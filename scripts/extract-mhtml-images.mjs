import { readFile, writeFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const MHTML_PATH = join(ROOT, "reference", "_קפואים מהבית_.mhtml");
const RAW_DIR = join(ROOT, "public", "products", "raw");
const UNMATCHED_DIR = join(ROOT, "reference", "extracted-images", "unmatched");
const JOTFORM_UPLOAD_PREFIX = "https://www.jotform.com/uploads/shalevht/form_files/";

const write = process.argv.includes("--write");

const ALIASES = [
  { productId: "red-velvet-lulu",              match: ["רד ולווט", "רד-ולווט", "רד וולווט", "רד וולבט"] },
  { productId: "krembo-galit",                 match: ["קרמבו"] },
  { productId: "oreo-cheesecake-tufina",       match: ["אוראו"] },
  { productId: "pizza-base-galit",             match: ["תחתיות פיצה", "תחתית פיצה", "בסיס פיצה"] },
  { productId: "burekas-cheese-galit",         match: ["בורקיטס", "בורקס גבינה"] },
  { productId: "burger-bun-galit",             match: ["לחמניית המבורגר", "לחמניות המבורגר"] },
  { productId: "rugelach-chocolate-tufina",    match: ["רוגלך שוקולד", "רוגלך"] },
  { productId: "bounty-bars-tufina",           match: ["חטיפי באונטי", "באונטי"] },
  { productId: "butter-cookies-galit",         match: ["עוגיות חמאה"] },
  { productId: "pistachio-ice-cream-monk",     match: ["גלידת פיסטוק", "גלידה פיסטוק"] },
  { productId: "peanut-butter-ice-cream-monk", match: ["גלידת חמאת בוטנים", "גלידה חמאת בוטנים"] },
  { productId: "halva-ice-cream-monk",         match: ["גלידת חלווה", "גלידה חלווה", "גלידת חלבה"] },
  { productId: "red-raspberry",                match: ["פטל אדום קפוא"] },
  { productId: "blueberries",                  match: ["אוכמניות קפוא", "אוכמניות כחולות"] },
  { productId: "black-raspberry",              match: ["פטל שחור קפוא"] },
];

function decodeQuotedPrintable(str) {
  const collapsed = str.replace(/=\r?\n/g, "");
  const bytes = [];
  for (let i = 0; i < collapsed.length; i++) {
    if (collapsed[i] === "=" && i + 2 < collapsed.length) {
      const hex = collapsed.substring(i + 1, i + 3);
      if (/^[0-9A-Fa-f]{2}$/.test(hex)) {
        bytes.push(parseInt(hex, 16));
        i += 2;
        continue;
      }
    }
    bytes.push(collapsed.charCodeAt(i));
  }
  return Buffer.from(bytes).toString("utf8");
}

function parseHeaders(headerBlock) {
  const headers = {};
  const lines = headerBlock.split(/\r?\n/);
  let current = null;
  for (const line of lines) {
    if (/^[ \t]/.test(line) && current) {
      headers[current] += " " + line.trim();
      continue;
    }
    const colon = line.indexOf(":");
    if (colon === -1) continue;
    const name = line.slice(0, colon).trim().toLowerCase();
    const value = line.slice(colon + 1).trim();
    headers[name] = value;
    current = name;
  }
  return headers;
}

function extractBoundary(firstHeaders) {
  const ct = firstHeaders["content-type"] || "";
  const m = ct.match(/boundary="([^"]+)"/) || ct.match(/boundary=([^;\s]+)/);
  if (!m) throw new Error("Could not extract boundary from top-level Content-Type");
  return m[1];
}

function splitParts(raw) {
  const headerEnd = raw.indexOf("\r\n\r\n");
  const splitPoint = headerEnd !== -1 ? headerEnd : raw.indexOf("\n\n");
  const topHeaders = parseHeaders(raw.slice(0, splitPoint));
  const boundary = extractBoundary(topHeaders);
  const delim = `--${boundary}`;
  const body = raw.slice(splitPoint).replace(/^\r?\n\r?\n/, "");
  const chunks = body.split(delim);
  const parts = [];
  for (const chunk of chunks) {
    const trimmed = chunk.replace(/^\r?\n/, "");
    if (!trimmed || trimmed.startsWith("--")) continue;
    const headEnd = trimmed.indexOf("\r\n\r\n");
    const pos = headEnd !== -1 ? headEnd : trimmed.indexOf("\n\n");
    if (pos === -1) continue;
    const headerBlock = trimmed.slice(0, pos);
    let partBody = trimmed.slice(pos).replace(/^\r?\n\r?\n/, "");
    partBody = partBody.replace(/\r?\n--?\s*$/, "").replace(/\r?\n$/, "");
    parts.push({ headers: parseHeaders(headerBlock), rawBody: partBody });
  }
  return parts;
}

function stripTags(htmlFragment) {
  return htmlFragment
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, " ")
    .trim();
}

function extFromUrl(url) {
  const m = url.match(/\.(jpg|jpeg|png|webp)(?:$|\?)/i);
  return m ? `.${m[1].toLowerCase()}` : ".jpg";
}

function safeSegmentFromUrl(url) {
  const lastSlash = url.lastIndexOf("/");
  const raw = lastSlash === -1 ? url : url.slice(lastSlash + 1);
  let decoded;
  try {
    decoded = decodeURIComponent(raw);
  } catch {
    decoded = raw;
  }
  return decoded.replace(/[\\/:*?"<>|]/g, "_");
}

function scrapeProducts(htmlBody) {
  const nameRe = /<span class="form-product-name" id="product-name-input_6_(\d+)"[^>]*>([\s\S]*?)<\/span>/g;
  const imgUrlRe = /<img [^>]*src="(https:\/\/www\.jotform\.com\/uploads\/shalevht\/form_files\/[^"]+)"/g;

  const imgPositions = [];
  let im;
  while ((im = imgUrlRe.exec(htmlBody)) !== null) {
    imgPositions.push({ pos: im.index, url: im[1] });
  }

  const records = new Map();
  let m;
  while ((m = nameRe.exec(htmlBody)) !== null) {
    const jotformId = m[1];
    if (records.has(jotformId)) continue;
    const name = stripTags(m[2]);
    if (!name) continue;
    const spanStart = m.index;
    let imageUrl = null;
    for (let i = imgPositions.length - 1; i >= 0; i--) {
      const entry = imgPositions[i];
      if (entry.pos >= spanStart) continue;
      if (spanStart - entry.pos > 16384) break;
      imageUrl = entry.url;
      break;
    }
    records.set(jotformId, { jotformId, name, imageUrl });
  }
  return [...records.values()];
}

function matchProducts(jotformRecords) {
  const matches = [];
  const unmatchedOurs = [];
  const consumedUrls = new Set();
  for (const alias of ALIASES) {
    const hit = jotformRecords.find(
      (r) =>
        r.imageUrl &&
        !consumedUrls.has(r.imageUrl) &&
        alias.match.some((needle) => r.name.includes(needle))
    );
    if (hit) {
      consumedUrls.add(hit.imageUrl);
      matches.push({ productId: alias.productId, name: hit.name, imageUrl: hit.imageUrl });
    } else {
      unmatchedOurs.push(alias.productId);
    }
  }
  return { matches, unmatchedOurs, consumedUrls };
}

async function main() {
  if (!existsSync(MHTML_PATH)) {
    console.error(`MHTML not found at ${MHTML_PATH}`);
    process.exit(1);
  }
  console.log(`reading ${MHTML_PATH}`);
  const raw = await readFile(MHTML_PATH, "latin1");
  const parts = splitParts(raw);
  console.log(`parsed ${parts.length} MIME parts`);

  let htmlBody = null;
  const images = new Map();

  for (const { headers, rawBody } of parts) {
    const ct = (headers["content-type"] || "").toLowerCase();
    const cte = (headers["content-transfer-encoding"] || "").toLowerCase();
    const location = headers["content-location"] || "";

    if (ct.startsWith("text/html")) {
      htmlBody = cte === "quoted-printable" ? decodeQuotedPrintable(rawBody) : rawBody;
      continue;
    }

    if (location.startsWith(JOTFORM_UPLOAD_PREFIX) && cte === "base64") {
      const bytes = Buffer.from(rawBody.replace(/\s+/g, ""), "base64");
      images.set(location, bytes);
    }
  }

  if (!htmlBody) {
    console.error("no HTML body found in MHTML");
    process.exit(1);
  }
  console.log(`found ${images.size} jotform upload images`);

  const jotformRecords = scrapeProducts(htmlBody);
  console.log(`scraped ${jotformRecords.length} unique jotform product records from HTML`);

  const { matches, unmatchedOurs, consumedUrls } = matchProducts(jotformRecords);

  console.log("\n=== matched (our-id ← jotform name ← source filename) ===");
  for (const m of matches) {
    const haveBytes = images.has(m.imageUrl) ? "✓" : "✗ NO BYTES";
    const seg = safeSegmentFromUrl(m.imageUrl).slice(0, 50);
    console.log(`  [${haveBytes}] ${m.productId.padEnd(30)} ← ${m.name.slice(0, 50)}  (src: ${seg})`);
  }

  console.log("\n=== unmatched (our-id, still emoji fallback) ===");
  if (unmatchedOurs.length === 0) {
    console.log("  (none — all 15 matched)");
  } else {
    for (const id of unmatchedOurs) console.log(`  ${id}`);
  }

  const leftoverUrls = [...images.keys()].filter((u) => !consumedUrls.has(u));
  console.log(`\n=== leftover jotform images (not in our catalog): ${leftoverUrls.length} ===`);
  for (const url of leftoverUrls) {
    const seg = safeSegmentFromUrl(url);
    const rec = jotformRecords.find((r) => r.imageUrl === url);
    const nameHint = rec ? rec.name : "(no product name found)";
    console.log(`  ${seg.slice(0, 60).padEnd(60)} ← ${nameHint}`);
  }

  if (!write) {
    console.log(`\ndry-run complete. re-run with --write to commit files to disk.`);
    return;
  }

  await mkdir(RAW_DIR, { recursive: true });
  await mkdir(UNMATCHED_DIR, { recursive: true });

  let written = 0;
  let skippedNoBytes = 0;
  for (const m of matches) {
    const bytes = images.get(m.imageUrl);
    if (!bytes) {
      console.log(`✗ ${m.productId} skipped — image bytes missing for ${m.imageUrl}`);
      skippedNoBytes++;
      continue;
    }
    if (bytes.length > 10 * 1024 * 1024) {
      console.log(`! ${m.productId} — large image ${Math.round(bytes.length / 1024)} KB, processing will still work`);
    }
    const ext = extFromUrl(m.imageUrl);
    const out = join(RAW_DIR, `${m.productId}${ext}`);
    await writeFile(out, bytes);
    console.log(`✓ raw/${m.productId}${ext} (${Math.round(bytes.length / 1024)} KB)`);
    written++;
  }

  let stashed = 0;
  for (const url of leftoverUrls) {
    const bytes = images.get(url);
    if (!bytes) continue;
    const seg = safeSegmentFromUrl(url);
    const out = join(UNMATCHED_DIR, seg);
    await writeFile(out, bytes);
    stashed++;
  }

  console.log(
    `\ndone: matched ${written}/${ALIASES.length}, unmatched ours [${unmatchedOurs.join(", ") || "-"}], stashed ${stashed} leftovers for review${skippedNoBytes ? `, ${skippedNoBytes} skipped (no bytes)` : ""}`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
