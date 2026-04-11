# קפואים מהבית — Landing Page Redesign Spec

**Date:** 2026-04-11
**Branch:** `feat/redesign-v1`
**Baseline commit on main:** `65e28d6` *(rebrand + cleanup from synthwave project)*

## 1. Overview

Static RTL Hebrew landing page for **קפואים מהבית**, a small Israeli business owned by **חני שלו**, selling handmade frozen treats from boutique Israeli producers — with a strong focus on keto / sugar-free / diabetic-friendly desserts.

The existing codebase was copied from an unrelated synthwave course landing page and partially rebranded. This spec describes the full content, structure, and visual redesign that turns it into a purpose-built brochure site for חני's business.

**This page is a brochure, not a store.** Orders flow through חני's existing JotForm; hesitant visitors use WhatsApp. The site does not capture leads, does not handle payments, and does not maintain its own product database — the JotForm is the source of truth for everything purchasable.

## 2. Goals

1. **Tell the brand's honest story** — handmade, Israeli, boutique producers, personally curated by חני — in a way that signals trust to first-time visitors within 10 seconds of landing.
2. **Show the actual products** — 15 hero items across 5 categories with real names and real prices pulled from the current JotForm — so visitors know what they'd be ordering before they click through.
3. **Reduce friction to the order form** — every CTA leads to the JotForm; every hesitation leads to WhatsApp. Two clear paths, no dead ends.
4. **Look coherent and professional from day one**, even before real product photography is uploaded, via tasteful CSS placeholders that don't shift layout when real images replace them.
5. **Stay easy to edit** — product data in a single TypeScript file, no CMS, no backend, no build-time secrets.

## 3. Non-goals / Out of scope

- **No on-site order capture.** No cart, no checkout, no payment. The JotForm is the single commerce surface.
- **No email lead capture.** The old `LeadForm` + Make.com webhook + `submitLead` helper are deleted and stay deleted.
- **No CMS / headless / admin UI.** Product data is hand-edited in a typed TS file and committed to git.
- **No per-product detail pages** — cards link straight to the JotForm.
- **No automated image import** from Instagram or Facebook. חני or the user manually drops files into `public/products/`.
- **No multi-language support.** Hebrew only.
- **No SEO pass / analytics / cookie consent / GDPR flow** in v1. Revisit post-launch if needed.
- **No redesign of the JotForm itself.** It's cluttered but works — out of scope for this project.

## 4. External integrations

| Purpose | URL / value | Notes |
|---|---|---|
| Order form | `https://www.jotform.com/form/242925242856058` | Opens in new tab on every primary CTA. |
| WhatsApp contact | `https://wa.me/972544953990` | Display format: `054-495-3990`. Opens in new tab on every secondary CTA. |
| Instagram | `https://www.instagram.com/hannyshalev/` | Footer social link. Also the source חני will use to pull product photos manually. |
| Facebook | *TBD — user to provide URL* | Footer social link. Show a disabled placeholder until provided. |
| Business email | *TBD — optional* | Footer contact column. Omit the row entirely if none. |

No API keys, no environment secrets, no runtime fetches to any of the above — they are plain `<a href>` links embedded in the static HTML.

## 5. Positioning & voice

**Positioning (locked):**

> *"פינוקים ביתיים ממיטב היצרנים הישראליים — טעם אמיתי של עוגה, גם בקיטו וגם לסוכרתיים."*

The brand is **not** "handmade Israeli food for everyone" (the earlier assumption). It is specifically **the best-tasting keto / sugar-free desserts in Israel, plus frozen fruit as a supporting category**. 95% of the actual JotForm catalog is keto/sugar-free sweets from four small producers (לולו בייקרי, גלית & גלבוע, תופינה, MonkPureKeto), plus one frozen-fruit category. The page must match the catalog, not an aspirational version of it.

**Voice:** warm, first-person, slightly informal, direct. Not "wellness brand" clinical. Not "mass-market supermarket" loud. Think *"the friend with great taste who finds small producers for you"*.

## 6. Visual direction

- **Theme:** "Farmhouse Green" — Deep Forest Green `#2D5A27` primary, Sage `#8EAC81` secondary, Warm Terracotta `#D4A373` accent, Cream `#F5F5DC` surface, off-white `#FDFCFB` background. These tokens already live in [app/globals.css](app/globals.css) under `@theme {}` — no changes to the palette.
- **Typography tweak:** add a warm **serif display font** for headlines (target: **Frank Ruhl Libre** from Google Fonts — renders Hebrew beautifully). Heebo stays as the body font; Assistant stays for labels and small text. The serif is reserved for: Hero headline, About headline, Order CTA headline, and section `h2`s.
- **Motion:** keep existing Framer Motion `whileInView` scroll-in animations. Subtle, no bouncing.
- **No retained synthwave elements** — no neon, no Orbitron, no grids, no scanlines, no glitch effects. The `frontend-design` "Dead-of-Night Arcade" overhaul from commit `7298423` is considered replaced by the Farmhouse Green theme.

## 7. Page structure

The page assembles these sections top-to-bottom:

| # | Section | Component | Status |
|---|---|---|---|
| 0 | Sticky header | `SiteHeader.tsx` | Copy refresh only |
| 1 | Hero | `HeroSection.tsx` | Full copy + content rewrite |
| 2 | About חני | `AboutHani.tsx` | **New file** |
| 3 | Who this is for (audience cards) | `ProblemSection.tsx` | Rewritten as 3 audience cards |
| 4 | Products (5 categories × 3 cards) | `ProductsSection.tsx` | **New file** |
| 5 | Why us (4 values cards) | `CourseModules.tsx` → `WhyUsSection.tsx` | Rename + trim 6→4 cards |
| 6 | Testimonials | `Testimonials.tsx` | Copy refresh, strip synthwave labels |
| 7 | Order CTA card | `OrderCTA.tsx` | **New file** (replaces deleted `LeadForm.tsx`) |
| 8 | Footer | `SiteFooter.tsx` | **New file** |

Rendered in [app/page.tsx](app/page.tsx) in the above order.

## 8. Section detail

### 8.0 SiteHeader *(copy refresh only)*

Current [components/SiteHeader.tsx](components/SiteHeader.tsx) structure is fine: sticky, brand on the right (RTL), center nav, left CTA. Changes:

- Nav links (4 total): `בית` · `עלינו` · `המוצרים` · `הזמנה` — pointing at `#hero`, `#about`, `#products`, `#order` respectively. All four target anchors are defined on the corresponding sections in §8.1 / §8.2 / §8.4 / §8.7.
- Primary CTA button: changes from `#lead-form` anchor to **external** `https://www.jotform.com/form/242925242856058` with `target="_blank" rel="noopener noreferrer"`. Label stays: `הזמינו עכשיו`.
- No WhatsApp button in the header — keeps it uncluttered. WhatsApp shows in Hero, Order CTA, and Footer.

### 8.1 Hero

- **Anchor id:** `#hero` (header nav target).
- **Background:** existing `organic-gradient` utility from `app/globals.css` + existing animated soft-blurred shapes (Framer Motion). Keep.
- **Content block:**
  - Tiny upper label: `· יצרנים קטנים · כחול־לבן · איכות ·`
  - **Headline (serif, large):**
    > *"סוף סוף פינוק שאפשר לאכול בלב שקט."*
  - **Sub:**
    > *"עוגות, גלידה ומאפים בעבודת יד — ללא סוכר, ללא קמח, טעם של פעם."*
  - **Primary CTA button:** `הזמינו עכשיו בטופס ↗` → JotForm (new tab)
  - **Secondary CTA button:** `שלחו הודעה בוואטסאפ →` → `wa.me/972544953990` (new tab). Outlined (ghost) style, not filled.
  - **Floating product strip:** 3 product mini-cards in a row (same aspect ratio as full product cards but name + price only, no producer line) using the first product of 3 different categories: *עוגת רד ולווט · גלידת חלווה · בורקיטס גבינה*. **Clicking any one scrolls to `#products` (anchor), NOT to JotForm** — this is intentional and the only place on the page where a product-like element doesn't open the order form. Rationale: the strip is a "scroll teaser" that leads the visitor deeper into the page, not a shortcut out of it.
- **Remove:** the current `גללו למטה` / scroll indicator. Unnecessary.

### 8.2 About חני *(new component `components/AboutHani.tsx`)*

- **Anchor id:** `#about` (header nav target).
- **Layout:** two-column desktop (photo right, text left per RTL), single-column mobile (photo on top).
- **Photo:** soft-cornered square (~`rounded-2xl`), warm drop shadow. File lives at `public/about/hani.jpg`. Until provided, render a CSS placeholder tile reading *"תמונה של חני"* with the same aspect ratio — zero layout shift when the real file lands.
- **Copy:** initial draft in Hebrew, to be refined with real material from חני. Structure:
  - Label: `· הכירו את חני ·`
  - **Serif headline:** *"אוכל שבא מהלב — ומיצרנים שבוחרים כל פרט ביד."*
  - Paragraph 1 (2 sentences): founder origin story — why she started.
  - Paragraph 2 (2 sentences): what she does differently — personal curation, tastes everything, commits only to what she'd serve her own kids.
  - **3 checkmark bullets:**
    - ✓ בחירה אישית של כל יצרן ויצרנית
    - ✓ עבודת יד · ישראלי · בלי פשרות
    - ✓ משלוחים אישיים בערי השרון
  - Signature line: *"— חני שלו, מייסדת"*
- **No stats / years in business / customer counts.** Intimate voice only.

### 8.3 Who this is for *(replaces current pain-points copy inside `ProblemSection.tsx`)*

- **Section label:** `הסקציה הזאת בשבילכם`
- **Headline (serif):** *"אם אתם מזהים את עצמכם באחד מהתיאורים האלה — אתם במקום הנכון."*
- **3 cards** in a row (desktop), stacked (mobile). Same visual card style as Products / Values (Clean Minimal, cream background, sage border):

| Icon | Card title | Body |
|---|---|---|
| 👩‍⚕️ | **אתם על קיטו** | *"נמאס לכם לוותר על פינוקים? כאן תמצאו עשרות עוגות ומאפים טעימים באמת — בלי להפר את המצב הקיטוגני."* |
| 🩸 | **אתם סוכרתיים** | *"כל מוצר שאנחנו מוכרים מתאים לתזונה דלת פחמימות. קינוח שלא מקפיץ את רמות הסוכר — סוף סוף."* |
| 👨‍👩‍👧 | **אתם מחפשים פינוק למשפחה** | *"עוגות יום הולדת, מאפים לארוחות בוקר, פינוקים לילדים — בלי סוכר לבן, בלי להתנצל."* |

- **No 01/02/03 numbering** from the current design — removed.

### 8.4 Products *(new component `components/ProductsSection.tsx`)*

- **Anchor id:** `#products` (header nav target).
- **Section label:** `· המוצרים שלנו ·`
- **Serif headline:** *"טעימה ממה שיש."*
- **Sub:** *"תמיד אפשר לראות את הקטלוג המלא ולהזמין דרך הטופס."*
- **5 category sub-sections**, each with:
  - Icon + category name (e.g. `🍰 העוגות`)
  - 3 product cards in a row (desktop), stacked (mobile)
  - `כל ה[category] →` link at the end of the row opening the JotForm
- **Bottom of section:** large CTA button `ראו את כל המוצרים בטופס ההזמנה ↗` → JotForm.
- **Card style:** **Style A — Clean Minimal** (picked in brainstorm). White card, sage border, green hover border, 4/5 aspect image area with CSS placeholder emoji + *"תמונה בקרוב"* footer, bold name, uppercase sage producer line, large green price, 1–2 cream pill tags.
- **Interaction:** clicking any card opens the JotForm in a new tab. No internal routing.

#### 8.4.1 Product data model

Data lives in a single file [lib/products.ts](lib/products.ts):

```ts
export type ProductCategory =
  | "cakes"
  | "savory"
  | "cookies"
  | "ice-cream"
  | "fruits";

export type ProductTag = "ללא סוכר" | "ללא גלוטן" | "קיטו" | "טבעוני";

export interface Product {
  id: string;            // stable slug, e.g. "red-velvet-lulu"
  name: string;          // Hebrew product name
  producer: string | null; // null for frozen fruits (no producer)
  price: number;         // in ILS whole shekels
  priceSuffix?: string;  // e.g. "/ק״ג" for fruits, "/½ ליטר" for ice cream
  category: ProductCategory;
  tags: ProductTag[];
  imageFilename: string | null; // e.g. "red-velvet-lulu.jpg", null = placeholder
  emoji: string;         // fallback tile content when image is null
}

export const CATEGORIES: Record<ProductCategory, { label: string; emoji: string }> = {
  cakes:    { label: "העוגות",          emoji: "🍰" },
  savory:   { label: "מאפים מלוחים",    emoji: "🥐" },
  cookies:  { label: "פינוקים ועוגיות", emoji: "🍪" },
  "ice-cream": { label: "גלידה קטוגנית", emoji: "🍦" },
  fruits:   { label: "פירות קפואים",   emoji: "🫐" },
};

export const PRODUCTS: Product[] = [ /* the 15 items below */ ];
```

#### 8.4.2 The 15 hero products

| id | category | name | producer | price | tags |
|---|---|---|---|---|---|
| `red-velvet-lulu` | cakes | עוגת רד ולווט | לולו בייקרי | 109 | ללא סוכר, ללא גלוטן |
| `krembo-galit` | cakes | עוגת קרמבו | גלית & גלבוע | 95 | ללא סוכר |
| `oreo-cheesecake-tufina` | cakes | עוגת גבינה אוראו | תופינה | 94 | ללא סוכר, קיטו |
| `pizza-base-galit` | savory | תחתיות פיצה אפויות | גלית & גלבוע | 65 | ללא סוכר |
| `burekas-cheese-galit` | savory | בורקיטס גבינה | גלית & גלבוע | 60 | ללא סוכר |
| `burger-bun-galit` | savory | לחמניית המבורגר | גלית & גלבוע | 38 | ללא סוכר |
| `rugelach-chocolate-tufina` | cookies | רוגלך שוקולד | תופינה | 63 | ללא סוכר |
| `bounty-bars-tufina` | cookies | חטיפי באונטי | תופינה | 54 | ללא סוכר, קיטו |
| `butter-cookies-galit` | cookies | עוגיות חמאה | גלית & גלבוע | 55 | ללא סוכר |
| `pistachio-ice-cream-monk` | ice-cream | גלידת פיסטוק (½ ליטר) | MonkPureKeto | 70 | ללא סוכר, קיטו |
| `peanut-butter-ice-cream-monk` | ice-cream | גלידת חמאת בוטנים (½ ליטר) | MonkPureKeto | 70 | ללא סוכר, קיטו |
| `halva-ice-cream-monk` | ice-cream | גלידת חלווה (½ ליטר) | MonkPureKeto | 70 | ללא סוכר, קיטו |
| `red-raspberry` | fruits | פטל אדום קפוא | *(null)* | 52 | *(none)* *(suffix `/ק״ג`)* |
| `blueberries` | fruits | אוכמניות כחולות קפואות | *(null)* | 40 | *(none)* *(suffix `/ק״ג`)* |
| `black-raspberry` | fruits | פטל שחור קפוא | *(null)* | 38 | *(none)* *(suffix `/ק״ג`)* |

All data above is pulled verbatim from the live JotForm extraction run on 2026-04-11.

### 8.5 Why us *(rename `CourseModules.tsx` → `WhyUsSection.tsx`, trim 6 → 4)*

- **Section label:** `· הערכים שלנו ·`
- **Serif headline:** *"למה לבחור בקפואים מהבית?"*
- **4 cards** in a 2×2 grid (desktop), stacked (mobile). Same Clean Minimal card style.

| Icon | Title | Body |
|---|---|---|
| 🇮🇱 | **100% כחול־לבן** | *"כל המוצרים מיוצרים בישראל על ידי יצרני בוטיק נבחרים אישית על ידי חני."* |
| 👐 | **עבודת יד** | *"אין כאן שום דבר מייצור המוני. כל עוגה, כל מאפה, כל בייגל — נעשו ביד של אדם אמיתי."* |
| 🔬 | **קיטו אמיתי** | *"לא 'דל סוכר' ולא 'ללא תוספת סוכר'. 0 סוכרים פשוטים. מתאים לסוכרתיים ולקיטוגנים אמיתיים."* |
| 🚚 | **ישר למקפיא** | *"איסוף ממרכז חלוקה בשרון או משלוח אישי לערי הסביבה. תוך ~48 שעות מההזמנה."* *(TBD: exact turnaround)* |

Card 4's "48 hours" line is a **placeholder** until חני confirms the real turnaround. If the answer is something vague like "weekly", rewrite accordingly.

### 8.6 Testimonials *(keep file, strip synthwave labels, rewrite placeholder copy)*

- **Section label:** `· ביקורות ·`
- **Serif headline:** *"מה הלקוחות שלנו מספרים."*
- **Trust line:** *"על סמך ביקורות מלקוחות בישראל."*
- **Remove:** the `USER_001` / `VERIFIED ▶` / `לקוח מאושר` labels. Remove the giant faded quote mark if it feels arcade-like; keep if it feels editorial.
- **3 placeholder testimonials** tied to the 3 audiences from 8.3 — marked clearly in code comments as `// TODO: replace with real quote`:

```
מיכל ל., רעננה — אמא לשלושה על קיטו
"סוף סוף יכולתי להזמין עוגת יום הולדת לילד שלי בלי לפחד.
 הרד ולווט של לולו פשוט מדהים — אף אחד לא האמין שאין סוכר."

יוסי ש., הוד השרון — סוכרתי סוג 2
"גליתי את MonkPureKeto דרך חני ומאז אני לא חוזר לגלידה רגילה.
 הסוכר שלי ביציבות הכי טובה שהייתה לי אי פעם."

דנה ב., כפר סבא — קיטו + משפחה
"הבורקיטס של גלית & גלבוע הצילו לי את ארוחות הבוקר.
 הילדים לא מרגישים שום הבדל, ואני רגועה שאני לא פוגעת באף אחד."
```

### 8.7 Order CTA card *(new component `components/OrderCTA.tsx`)*

- **Anchor id:** `#order` (header nav target).
- **Single large card**, centered, maximum width ~640px, cream background, subtle forest-green border, warm shadow.
- **Label:** `· מוכנים להתחיל? ·`
- **Serif headline (2 lines):** *"הדרך הקצרה ביותר לפינוק / שאתם יכולים לאכול בלב שקט."*
- **Three-step mini-list** (numbered circles):
  1. ממלאים את הטופס עם המוצרים שבחרתם
  2. מאשרים איסוף או משלוח בערי השרון
  3. נכנסים למקפיא — ונהנים
- **Two CTA buttons** side-by-side: `הזמינו בטופס ↗` (primary, JotForm) + `שאלו בוואטסאפ →` (secondary, WhatsApp). Same styling as the Hero pair — brand consistency.
- **Delivery cities line** below buttons (tiny, muted): *"משלוחים ל: רעננה · כפר סבא · הוד השרון · רמת השרון · הרצליה"* — **placeholder list**, real list TBD from חני.

### 8.8 Footer *(new component `components/SiteFooter.tsx`)*

- **Background:** subtle darker cream or `primary/5` tint to separate from page body.
- **Three columns** on desktop, stacked on mobile:
  - **Column 1 — צרו קשר:** 📞 `054-495-3990` · 💬 וואטסאפ link · ✉️ email *(omit if none)*
  - **Column 2 — עקבו:** 📸 Instagram link · 📘 Facebook link *(disabled placeholder until URL provided)*
  - **Column 3 — מידע:** איסוף ומשלוח · שאלות נפוצות *(dead anchor)* · תנאי שימוש *(dead anchor)*
- **Brand line at top of footer:** `קפואים מהבית 🩵❄️` + tagline `אוכל ביתי מיצרנים קטנים בישראל`
- **Copyright line at bottom:** `© 2026 קפואים מהבית · חני שלו · כל הזכויות שמורות` + tiny line `נבנה באהבה 🌱`

## 9. File changes summary

**New files:**
- `components/AboutHani.tsx`
- `components/ProductsSection.tsx`
- `components/ProductCard.tsx` *(extracted from `ProductsSection` for reuse in Hero product strip)*
- `components/OrderCTA.tsx`
- `components/SiteFooter.tsx`
- `components/WhyUsSection.tsx` *(renamed from `CourseModules.tsx`)*
- `lib/products.ts`
- `public/about/` *(folder only — `hani.jpg` dropped in later by user)*
- `public/products/` *(folder already exists — files dropped in later)*

**Modified files:**
- `app/layout.tsx` — add Frank Ruhl Libre from Google Fonts
- `app/globals.css` — register `--font-family-serif` token and `.font-serif-display` utility
- `app/page.tsx` — new section order, swap `CourseModules` → `WhyUsSection`, add `AboutHani` / `ProductsSection` / `OrderCTA` / `SiteFooter`
- `components/SiteHeader.tsx` — nav link copy, CTA now links to JotForm (external)
- `components/HeroSection.tsx` — full content rewrite per §8.1
- `components/ProblemSection.tsx` — full content rewrite per §8.3 (keep file, rewrite body)
- `components/Testimonials.tsx` — copy refresh, remove synthwave labels per §8.6

**Deleted files:**
- `components/CourseModules.tsx` *(replaced by `WhyUsSection.tsx`)*

## 10. Technical constraints

- **Next.js 16 App Router + TypeScript**, static export (`output: "export"`).
- **Tailwind v4** config in [app/globals.css](app/globals.css) `@theme {}` blocks — no `tailwind.config.ts`.
- **All animated components `"use client"`** (Framer Motion requirement).
- **RTL-aware CSS:** use logical properties (`border-s`, `ps-`, `ms-`), never directional (`border-r`, `pr-`, `mr-`).
- **Stable `key` props on list items** — use the `id` field from the product data, not array index.
- **All external links** use `target="_blank" rel="noopener noreferrer"`.
- **Image files** must be placed manually in `public/products/` and `public/about/`. The build doesn't fetch anything at build time or runtime.
- **Build must stay green** (`npm run build`) after every commit on the feature branch.

## 11. Open items (not blocking — use placeholders)

All of these are "fill in when חני/user has the data, no placeholder harm in the meantime":

1. Photo of חני (`public/about/hani.jpg`)
2. חני's real 2–3 sentence bio from IG/FB "About"
3. Real product photos (`public/products/*.jpg`, 15 files)
4. Real customer testimonials (3 × name + city + quote)
5. Real delivery turnaround time (for Why us card 4 + Order CTA)
6. Real list of delivery cities (for Order CTA + possibly Footer)
7. Facebook page URL (for Footer social)
8. Business email (for Footer contact, optional)

## 12. Success criteria

The redesign is considered done when:

1. `npm run build` completes with 0 errors and 0 TypeScript errors.
2. The page renders correctly in the browser (`npm run dev`) with no runtime warnings.
3. Every CTA labeled "הזמינו..." opens the correct JotForm URL in a new tab.
4. Every CTA labeled "וואטסאפ" opens `wa.me/972544953990` in a new tab.
5. All 15 products render with correct names, producers, prices, and tags as listed in §8.4.2.
6. All placeholder slots (photos, missing bio, missing testimonials) render without breaking layout.
7. Mobile layout (≤720px wide) is legible, properly stacked, and has no horizontal scroll.
8. All internal section anchors (`#hero`, `#about`, `#products`, `#order`) scroll smoothly when clicked from the header nav.
9. The redesign branch `feat/redesign-v1` is merged back to `main` cleanly and a git tag `v1.0` is created on that merge commit.
