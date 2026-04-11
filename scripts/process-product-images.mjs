import { readdir, readFile, stat, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join, parse, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const RAW_DIR = join(ROOT, "public", "products", "raw");
const OUT_DIR = join(ROOT, "public", "products");
const PRODUCTS_FILE = join(ROOT, "lib", "products.ts");

const VALID_EXTS = new Set([".jpg", ".jpeg", ".png", ".webp", ".heic", ".heif"]);
const force = process.argv.includes("--force");

async function loadProductIds() {
  const src = await readFile(PRODUCTS_FILE, "utf8");
  const ids = new Set();
  for (const match of src.matchAll(/id:\s*"([^"]+)"/g)) {
    ids.add(match[1]);
  }
  return ids;
}

async function processOne(inputPath, outputPath) {
  await sharp(inputPath, { failOn: "none" })
    .rotate()
    .resize({ width: 800, height: 1000, fit: "cover", position: "attention" })
    .modulate({ saturation: 1.05, brightness: 1.02 })
    .sharpen({ sigma: 0.6 })
    .webp({ quality: 75, effort: 5 })
    .toFile(outputPath);
  const { size } = await stat(outputPath);
  return size;
}

async function main() {
  if (!existsSync(RAW_DIR)) {
    console.log(`raw dir not found at ${RAW_DIR} — nothing to do.`);
    return;
  }

  await mkdir(OUT_DIR, { recursive: true });
  const productIds = await loadProductIds();
  const entries = await readdir(RAW_DIR);

  let processed = 0;
  let skipped = 0;
  let unknown = 0;

  for (const entry of entries) {
    if (entry.startsWith(".")) continue;
    const { name: stem, ext } = parse(entry);
    const extLower = ext.toLowerCase();

    if (!VALID_EXTS.has(extLower)) {
      continue;
    }
    if (!productIds.has(stem)) {
      console.warn(`? unknown stem "${stem}" — skipping (not in lib/products.ts)`);
      unknown++;
      continue;
    }

    const inputPath = join(RAW_DIR, entry);
    const outputPath = join(OUT_DIR, `${stem}.webp`);

    if (existsSync(outputPath) && !force) {
      console.log(`- ${stem}.webp already exists — skipping (use --force to overwrite)`);
      skipped++;
      continue;
    }

    try {
      const size = await processOne(inputPath, outputPath);
      const kb = Math.round(size / 1024);
      console.log(`✓ ${stem}.webp (${kb} KB)`);
      processed++;
    } catch (err) {
      console.error(`✗ ${stem}: ${err.message}`);
    }
  }

  console.log(
    `\ndone: ${processed} processed, ${skipped} skipped${unknown ? `, ${unknown} unknown` : ""}`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
