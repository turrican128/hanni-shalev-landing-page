# קפואים מהבית — Landing Page Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn the rebranded-but-still-synthwave-shaped codebase into a finished Hebrew RTL brochure landing page for קפואים מהבית — with real catalog data, 9 sections, a serif display font, and every CTA pointing at חני's existing JotForm or WhatsApp.

**Architecture:** Static Next.js 16 App Router page composed of focused section components in `components/`. Product data lives in a single typed file at `lib/products.ts`; one reusable `ProductCard` component renders both the Hero teaser strip and the ProductsSection grid. No backend, no API routes, no lead capture. Every section sits on the existing Farmhouse Green Tailwind v4 tokens from `app/globals.css` — we add a serif display font (Frank Ruhl Libre) for headlines but do not change the palette. Framer Motion `whileInView` stays in place for scroll-in animation.

**Tech Stack:** Next.js 16 (App Router, `output: "export"`), TypeScript, Tailwind CSS v4 (`@theme {}` in `globals.css`, no `tailwind.config.ts`), shadcn/ui v4 primitives (`button`, `card`, `input`, `label` already in `components/ui/`), Framer Motion v12, Google Fonts (Heebo + Assistant + Frank Ruhl Libre). Static export to `out/`.

**Spec:** [docs/specs/2026-04-11-kfooim-mehabayit-redesign.md](../specs/2026-04-11-kfooim-mehabayit-redesign.md) — section numbers below (§8.x) reference the spec.

**Branch:** `feat/redesign-v1` (already checked out). Baseline on `main`: `65e28d6`.

---

## File Inventory

**New files created in this plan:**
- `lib/products.ts` — product data + types + category map
- `components/ProductCard.tsx` — reusable product card with `full` and `mini` variants
- `components/ProductsSection.tsx` — 5-category products section
- `components/AboutHani.tsx` — About חני section
- `components/OrderCTA.tsx` — order CTA card section
- `components/SiteFooter.tsx` — 3-column footer
- `components/WhyUsSection.tsx` — 4 values cards (replaces `CourseModules.tsx`)
- `public/about/.gitkeep` — placeholder so folder exists in git

**Modified files:**
- `app/layout.tsx` — add Frank Ruhl Libre Google Fonts link
- `app/globals.css` — add `--font-family-serif` token + `.font-serif-display` utility
- `app/page.tsx` — new section order and imports
- `components/SiteHeader.tsx` — 4 nav links, external JotForm CTA
- `components/HeroSection.tsx` — full rewrite per §8.1 (new copy, two CTAs, floating product strip)
- `components/ProblemSection.tsx` — full rewrite as 3 audience cards per §8.3
- `components/Testimonials.tsx` — strip synthwave labels, refresh copy per §8.6

**Deleted files:**
- `components/CourseModules.tsx` (replaced by `WhyUsSection.tsx`)

**External integrations used throughout (constants):**
- `JOTFORM_URL = "https://www.jotform.com/form/242925242856058"`
- `WHATSAPP_URL = "https://wa.me/972544953990"`
- `WHATSAPP_DISPLAY = "054-495-3990"`
- `INSTAGRAM_URL = "https://www.instagram.com/hannyshalev/"`

---

## Task 1: Foundation — serif font, CSS tokens, product data

Sets up the three pieces every later task depends on: the serif display font wired up via Google Fonts, a Tailwind v4 theme token + utility for it, and the typed product catalog.

**Files:**
- Modify: `app/layout.tsx:16-20`
- Modify: `app/globals.css:137-181`
- Create: `lib/products.ts`
- Create: `public/about/.gitkeep`

- [ ] **Step 1.1: Add Frank Ruhl Libre to the Google Fonts link**

Open [app/layout.tsx](app/layout.tsx) and replace the existing Google Fonts `<link>` tag (line 19) so it loads Frank Ruhl Libre alongside Assistant and Heebo. Exact replacement:

```tsx
<link href="https://fonts.googleapis.com/css2?family=Assistant:wght@300;400;600;700;800&family=Frank+Ruhl+Libre:wght@500;700;900&family=Heebo:wght@300;400;500;700;900&display=swap" rel="stylesheet" />
```

Nothing else in `layout.tsx` changes.

- [ ] **Step 1.2: Register the serif token and utility in globals.css**

Open [app/globals.css](app/globals.css). In the second `@theme {}` block (the Healthy Keto Theme block, around line 137), add a new font-family token below the existing Heebo/Assistant tokens:

```css
  --font-family-serif: 'Frank Ruhl Libre', serif;
```

So the block reads (for the `Font family` group):
```css
  /* Font family */
  --font-family-assistant: 'Assistant', sans-serif;
  --font-family-heebo: 'Heebo', sans-serif;
  --font-family-serif: 'Frank Ruhl Libre', serif;
```

Then add a new utility inside the existing `@layer utilities {}` block (around line 168), below `.font-assistant`:

```css
  .font-serif-display {
    font-family: 'Frank Ruhl Libre', serif;
    font-weight: 700;
    letter-spacing: -0.01em;
  }
```

No other changes to `globals.css`. Leave the `organic-gradient`, `pill-shape`, and `text-balance` utilities as-is.

- [ ] **Step 1.3: Create `lib/products.ts` with the catalog**

Create a new file at `lib/products.ts` with the 15 hero products. Full contents:

```ts
export type ProductCategory =
  | "cakes"
  | "savory"
  | "cookies"
  | "ice-cream"
  | "fruits";

export type ProductTag = "ללא סוכר" | "ללא גלוטן" | "קיטו" | "טבעוני";

export interface Product {
  id: string;
  name: string;
  producer: string | null;
  price: number;
  priceSuffix?: string;
  category: ProductCategory;
  tags: ProductTag[];
  imageFilename: string | null;
  emoji: string;
}

export interface CategoryMeta {
  label: string;
  emoji: string;
}

export const CATEGORIES: Record<ProductCategory, CategoryMeta> = {
  cakes: { label: "העוגות", emoji: "🍰" },
  savory: { label: "מאפים מלוחים", emoji: "🥐" },
  cookies: { label: "פינוקים ועוגיות", emoji: "🍪" },
  "ice-cream": { label: "גלידה קטוגנית", emoji: "🍦" },
  fruits: { label: "פירות קפואים", emoji: "🫐" },
};

export const CATEGORY_ORDER: ProductCategory[] = [
  "cakes",
  "savory",
  "cookies",
  "ice-cream",
  "fruits",
];

export const PRODUCTS: Product[] = [
  // ─── Cakes ─────────────────────────────────────
  {
    id: "red-velvet-lulu",
    name: "עוגת רד ולווט",
    producer: "לולו בייקרי",
    price: 109,
    category: "cakes",
    tags: ["ללא סוכר", "ללא גלוטן"],
    imageFilename: null,
    emoji: "🍰",
  },
  {
    id: "krembo-galit",
    name: "עוגת קרמבו",
    producer: "גלית & גלבוע",
    price: 95,
    category: "cakes",
    tags: ["ללא סוכר"],
    imageFilename: null,
    emoji: "🧁",
  },
  {
    id: "oreo-cheesecake-tufina",
    name: "עוגת גבינה אוראו",
    producer: "תופינה",
    price: 94,
    category: "cakes",
    tags: ["ללא סוכר", "קיטו"],
    imageFilename: null,
    emoji: "🎂",
  },
  // ─── Savory ────────────────────────────────────
  {
    id: "pizza-base-galit",
    name: "תחתיות פיצה אפויות",
    producer: "גלית & גלבוע",
    price: 65,
    category: "savory",
    tags: ["ללא סוכר"],
    imageFilename: null,
    emoji: "🍕",
  },
  {
    id: "burekas-cheese-galit",
    name: "בורקיטס גבינה",
    producer: "גלית & גלבוע",
    price: 60,
    category: "savory",
    tags: ["ללא סוכר"],
    imageFilename: null,
    emoji: "🥟",
  },
  {
    id: "burger-bun-galit",
    name: "לחמניית המבורגר",
    producer: "גלית & גלבוע",
    price: 38,
    category: "savory",
    tags: ["ללא סוכר"],
    imageFilename: null,
    emoji: "🍔",
  },
  // ─── Cookies ───────────────────────────────────
  {
    id: "rugelach-chocolate-tufina",
    name: "רוגלך שוקולד",
    producer: "תופינה",
    price: 63,
    category: "cookies",
    tags: ["ללא סוכר"],
    imageFilename: null,
    emoji: "🥐",
  },
  {
    id: "bounty-bars-tufina",
    name: "חטיפי באונטי",
    producer: "תופינה",
    price: 54,
    category: "cookies",
    tags: ["ללא סוכר", "קיטו"],
    imageFilename: null,
    emoji: "🍫",
  },
  {
    id: "butter-cookies-galit",
    name: "עוגיות חמאה",
    producer: "גלית & גלבוע",
    price: 55,
    category: "cookies",
    tags: ["ללא סוכר"],
    imageFilename: null,
    emoji: "🍪",
  },
  // ─── Ice cream ─────────────────────────────────
  {
    id: "pistachio-ice-cream-monk",
    name: "גלידת פיסטוק",
    producer: "MonkPureKeto",
    price: 70,
    priceSuffix: "/½ ליטר",
    category: "ice-cream",
    tags: ["ללא סוכר", "קיטו"],
    imageFilename: null,
    emoji: "🍨",
  },
  {
    id: "peanut-butter-ice-cream-monk",
    name: "גלידת חמאת בוטנים",
    producer: "MonkPureKeto",
    price: 70,
    priceSuffix: "/½ ליטר",
    category: "ice-cream",
    tags: ["ללא סוכר", "קיטו"],
    imageFilename: null,
    emoji: "🥜",
  },
  {
    id: "halva-ice-cream-monk",
    name: "גלידת חלווה",
    producer: "MonkPureKeto",
    price: 70,
    priceSuffix: "/½ ליטר",
    category: "ice-cream",
    tags: ["ללא סוכר", "קיטו"],
    imageFilename: null,
    emoji: "🍦",
  },
  // ─── Frozen fruits ─────────────────────────────
  {
    id: "red-raspberry",
    name: "פטל אדום קפוא",
    producer: null,
    price: 52,
    priceSuffix: "/ק״ג",
    category: "fruits",
    tags: [],
    imageFilename: null,
    emoji: "🍓",
  },
  {
    id: "blueberries",
    name: "אוכמניות כחולות קפואות",
    producer: null,
    price: 40,
    priceSuffix: "/ק״ג",
    category: "fruits",
    tags: [],
    imageFilename: null,
    emoji: "🫐",
  },
  {
    id: "black-raspberry",
    name: "פטל שחור קפוא",
    producer: null,
    price: 38,
    priceSuffix: "/ק״ג",
    category: "fruits",
    tags: [],
    imageFilename: null,
    emoji: "🖤",
  },
];

export function productsByCategory(category: ProductCategory): Product[] {
  return PRODUCTS.filter((p) => p.category === category);
}

export function productById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}
```

- [ ] **Step 1.4: Create empty `public/about/` folder so it commits**

Create a `.gitkeep` sentinel so the folder exists in git even before `hani.jpg` is dropped in. Run:

```bash
mkdir -p public/about && touch public/about/.gitkeep
```

- [ ] **Step 1.5: Verify the foundation builds**

Run:

```bash
npm run build
```

Expected: build succeeds with 0 errors. Warnings about missing images are fine (there are none referenced yet). The build should finish in roughly 3–5 seconds the same as the baseline.

- [ ] **Step 1.6: Commit**

```bash
git add app/layout.tsx app/globals.css lib/products.ts public/about/.gitkeep
git commit -m "feat(foundation): add serif display font + product catalog"
```

---

## Task 2: ProductCard component

A single reusable card component with two visual variants. The `full` variant is the Clean Minimal design chosen in brainstorming: 4/5 aspect image area, name, uppercase sage producer line, big green price, cream pill tags. The `mini` variant drops the producer and tags to fit in the Hero floating product strip. Both variants render as `<a>` tags pointing to the JotForm except when used inside the Hero strip, where they scroll to `#products` instead (controlled via the `href` prop).

**Files:**
- Create: `components/ProductCard.tsx`

- [ ] **Step 2.1: Write the component**

Create `components/ProductCard.tsx` with the following exact content:

```tsx
"use client";

import type { Product } from "@/lib/products";

interface ProductCardProps {
  product: Product;
  variant?: "full" | "mini";
  href: string;
  target?: "_blank" | "_self";
}

export function ProductCard({
  product,
  variant = "full",
  href,
  target = "_blank",
}: ProductCardProps) {
  const isMini = variant === "mini";
  const rel = target === "_blank" ? "noopener noreferrer" : undefined;

  return (
    <a
      href={href}
      target={target}
      rel={rel}
      className="group block overflow-hidden rounded-2xl bg-white border transition-all duration-200 hover:-translate-y-1"
      style={{
        borderColor: "rgba(45, 90, 39, 0.1)",
        fontFamily: "'Heebo', sans-serif",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "var(--color-primary)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "rgba(45, 90, 39, 0.1)";
      }}
    >
      {/* Image area with placeholder */}
      <div
        className="relative flex items-center justify-center"
        style={{
          aspectRatio: isMini ? "1 / 1" : "4 / 5",
          background: "linear-gradient(135deg, #F5F5DC, #E8E4C9)",
          color: "rgba(45, 90, 39, 0.3)",
          fontSize: isMini ? "2.5rem" : "3rem",
        }}
        aria-hidden
      >
        <span>{product.emoji}</span>
        {product.imageFilename === null && (
          <span
            className="font-assistant absolute bottom-2 left-1/2 -translate-x-1/2 text-[10px] tracking-wider"
            style={{ color: "rgba(45, 90, 39, 0.5)" }}
          >
            תמונה בקרוב
          </span>
        )}
      </div>

      {/* Body */}
      <div className={isMini ? "p-3 text-center" : "px-4 pt-3 pb-4"}>
        <div
          className={
            isMini
              ? "font-bold text-sm text-foreground mb-1 leading-tight"
              : "font-bold text-base text-foreground mb-1 leading-tight"
          }
          style={{ color: "#2D3436" }}
        >
          {product.name}
        </div>

        {!isMini && product.producer && (
          <div
            className="font-assistant text-[11px] font-semibold tracking-wider uppercase mb-2"
            style={{ color: "var(--color-secondary)" }}
          >
            {product.producer}
          </div>
        )}

        <div
          className="font-black block"
          style={{
            color: "var(--color-primary)",
            fontSize: isMini ? "1.1rem" : "1.35rem",
          }}
        >
          ₪{product.price}
          {product.priceSuffix && (
            <span className="text-xs font-bold me-1">
              {product.priceSuffix}
            </span>
          )}
        </div>

        {!isMini && product.tags.length > 0 && (
          <div className="flex gap-1.5 mt-2 flex-wrap">
            {product.tags.map((tag) => (
              <span
                key={tag}
                className="font-assistant text-[10px] font-semibold px-2 py-0.5 rounded-full"
                style={{
                  background: "rgba(45, 90, 39, 0.08)",
                  color: "var(--color-primary)",
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </a>
  );
}
```

- [ ] **Step 2.2: Verify the build with the new component unused**

The file is not yet imported anywhere — it must still type-check and build clean. Run:

```bash
npm run build
```

Expected: 0 errors, 0 TypeScript errors.

- [ ] **Step 2.3: Commit**

```bash
git add components/ProductCard.tsx
git commit -m "feat(products): add reusable ProductCard component"
```

---

## Task 3: ProductsSection component

The main products section per §8.4 of the spec. 5 category sub-sections, each with a category heading and 3 `ProductCard`s in a row. Ends with a big CTA button to the JotForm. Gets the `#products` anchor id so the header nav link and the Hero floating strip both target it.

**Files:**
- Create: `components/ProductsSection.tsx`

- [ ] **Step 3.1: Write the component**

Create `components/ProductsSection.tsx` with the following exact content:

```tsx
"use client";

import { motion } from "framer-motion";
import { ProductCard } from "./ProductCard";
import {
  CATEGORIES,
  CATEGORY_ORDER,
  productsByCategory,
} from "@/lib/products";

const JOTFORM_URL = "https://www.jotform.com/form/242925242856058";

export function ProductsSection() {
  return (
    <section id="products" className="py-28 px-4 max-w-6xl mx-auto">
      {/* Section label */}
      <motion.div
        className="flex items-center justify-center gap-4 mb-6"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <span className="h-px flex-1 max-w-16 bg-primary/30" />
        <span
          className="font-assistant text-[12px] tracking-wide uppercase font-semibold"
          style={{ color: "var(--color-primary)" }}
        >
          · המוצרים שלנו ·
        </span>
        <span className="h-px flex-1 max-w-16 bg-primary/30" />
      </motion.div>

      {/* Headline */}
      <motion.h2
        className="font-serif-display text-4xl md:text-5xl text-center mb-3 text-foreground"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        טעימה ממה שיש.
      </motion.h2>

      <motion.p
        className="text-center text-sm md:text-base mb-16 font-assistant text-foreground/60 max-w-xl mx-auto"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
      >
        תמיד אפשר לראות את הקטלוג המלא ולהזמין דרך הטופס.
      </motion.p>

      {/* Category blocks */}
      <div className="space-y-20">
        {CATEGORY_ORDER.map((categoryKey, blockIndex) => {
          const meta = CATEGORIES[categoryKey];
          const items = productsByCategory(categoryKey);
          return (
            <motion.div
              key={categoryKey}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: blockIndex * 0.05, duration: 0.5 }}
            >
              {/* Category header */}
              <div className="flex items-baseline justify-between mb-6 border-b pb-3"
                   style={{ borderColor: "rgba(45, 90, 39, 0.15)" }}>
                <h3
                  className="font-serif-display text-2xl md:text-3xl flex items-center gap-3"
                  style={{ color: "var(--color-primary)" }}
                >
                  <span aria-hidden>{meta.emoji}</span>
                  <span>{meta.label}</span>
                </h3>
                <a
                  href={JOTFORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-assistant text-xs md:text-sm font-semibold hover:underline whitespace-nowrap"
                  style={{ color: "var(--color-secondary)" }}
                >
                  כל ה{meta.label} →
                </a>
              </div>

              {/* Cards grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {items.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    variant="full"
                    href={JOTFORM_URL}
                  />
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Bottom CTA */}
      <motion.div
        className="flex justify-center mt-20"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <a
          href={JOTFORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="font-assistant text-base md:text-lg font-bold px-10 py-4 rounded-full text-white shadow-organic transition-all duration-300 hover:-translate-y-0.5"
          style={{
            background:
              "linear-gradient(135deg, var(--color-primary) 0%, var(--color-leaf-green) 100%)",
          }}
        >
          ראו את כל המוצרים בטופס ההזמנה ↗
        </a>
      </motion.div>
    </section>
  );
}
```

- [ ] **Step 3.2: Build check**

Run:

```bash
npm run build
```

Expected: 0 errors, 0 TypeScript errors. The component is still unused so there is nothing to visually verify yet.

- [ ] **Step 3.3: Commit**

```bash
git add components/ProductsSection.tsx
git commit -m "feat(products): add ProductsSection with 5 categories"
```

---

## Task 4: AboutHani component

Two-column on desktop (photo right per RTL, text left), single-column on mobile. Photo is a CSS placeholder tile until `public/about/hani.jpg` exists — reading `hani.jpg` via `<Image>` would fail on static export if the file is missing, so we use a plain `<img>` with an `onError` fallback to the placeholder. That way when חני drops the file in, nothing changes visually except the photo appearing.

**Files:**
- Create: `components/AboutHani.tsx`

- [ ] **Step 4.1: Write the component**

Create `components/AboutHani.tsx` with the following exact content:

```tsx
"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export function AboutHani() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section id="about" className="py-28 px-4 max-w-5xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-5 gap-10 md:gap-14 items-center">
        {/* Photo — takes 2 of 5 columns on desktop, appears on right in RTL */}
        <motion.div
          className="md:col-span-2 order-1 md:order-2"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div
            className="relative aspect-square rounded-2xl overflow-hidden shadow-organic"
            style={{
              background:
                "linear-gradient(135deg, var(--color-cream) 0%, #E8E4C9 100%)",
            }}
          >
            {!imageFailed && (
              <img
                src="/about/hani.jpg"
                alt="חני שלו — מייסדת קפואים מהבית"
                className="absolute inset-0 w-full h-full object-cover"
                onError={() => setImageFailed(true)}
              />
            )}
            {imageFailed && (
              <div
                className="absolute inset-0 flex items-center justify-center font-assistant text-sm"
                style={{ color: "rgba(45, 90, 39, 0.5)" }}
              >
                תמונה של חני
              </div>
            )}
          </div>
        </motion.div>

        {/* Text — 3 of 5 columns on desktop, appears on left in RTL */}
        <motion.div
          className="md:col-span-3 order-2 md:order-1"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="h-px w-10 bg-primary/30" />
            <span
              className="font-assistant text-[12px] tracking-wide uppercase font-semibold"
              style={{ color: "var(--color-primary)" }}
            >
              · הכירו את חני ·
            </span>
          </div>

          <h2 className="font-serif-display text-3xl md:text-4xl lg:text-5xl mb-6 leading-tight text-foreground">
            אוכל שבא מהלב — ומיצרנים
            <br />
            שבוחרים כל פרט ביד.
          </h2>

          <p className="font-assistant text-base md:text-lg text-foreground/75 leading-relaxed mb-4">
            התחלתי את קפואים מהבית כי רציתי שגם מי שבתזונה מיוחדת — קיטו, ללא
            סוכר, סוכרתיים — יוכל פשוט ליהנות מקינוח טוב. לא &quot;מותר&quot;, לא
            &quot;מותאם&quot;. טוב.
          </p>
          <p className="font-assistant text-base md:text-lg text-foreground/75 leading-relaxed mb-6">
            אני עובדת אישית עם כל יצרן ויצרנית, טועמת הכל לפני שהוא נכנס לקטלוג,
            ומכניסה רק מוצרים שהייתי מגישה לילדים שלי. זה לא תכנון גדול — זה
            סטנדרט.
          </p>

          <ul className="space-y-2 mb-6">
            {[
              "בחירה אישית של כל יצרן ויצרנית",
              "עבודת יד · ישראלי · בלי פשרות",
              "משלוחים אישיים בערי השרון",
            ].map((line) => (
              <li
                key={line}
                className="flex items-center gap-3 font-assistant text-sm md:text-base text-foreground/80"
              >
                <span
                  className="inline-flex h-6 w-6 items-center justify-center rounded-full text-white text-xs font-bold shrink-0"
                  style={{ background: "var(--color-primary)" }}
                  aria-hidden
                >
                  ✓
                </span>
                <span>{line}</span>
              </li>
            ))}
          </ul>

          <div
            className="font-assistant text-sm italic"
            style={{ color: "var(--color-primary)" }}
          >
            — חני שלו, מייסדת
          </div>
        </motion.div>
      </div>
    </section>
  );
}
```

- [ ] **Step 4.2: Build check**

Run:

```bash
npm run build
```

Expected: 0 errors. Next may warn about using `<img>` instead of `<Image>` — that is intentional here (static export + missing file need graceful fallback) and the warning does not fail the build. Leave it.

- [ ] **Step 4.3: Commit**

```bash
git add components/AboutHani.tsx
git commit -m "feat(about): add AboutHani section with photo fallback"
```

---

## Task 5: OrderCTA component

The single-card order CTA section from §8.7. Centered, cream background, forest-green border, serif headline, 3 numbered steps, two buttons side-by-side (JotForm primary, WhatsApp secondary), muted delivery-cities line at the bottom.

**Files:**
- Create: `components/OrderCTA.tsx`

- [ ] **Step 5.1: Write the component**

Create `components/OrderCTA.tsx` with the following exact content:

```tsx
"use client";

import { motion } from "framer-motion";

const JOTFORM_URL = "https://www.jotform.com/form/242925242856058";
const WHATSAPP_URL = "https://wa.me/972544953990";

const STEPS = [
  "ממלאים את הטופס עם המוצרים שבחרתם",
  "מאשרים איסוף או משלוח בערי השרון",
  "נכנסים למקפיא — ונהנים",
];

export function OrderCTA() {
  return (
    <section id="order" className="py-28 px-4">
      <motion.div
        className="mx-auto max-w-2xl rounded-3xl p-8 md:p-12 text-center shadow-organic"
        style={{
          background: "var(--color-cream)",
          border: "1px solid rgba(45, 90, 39, 0.25)",
        }}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center justify-center gap-3 mb-4">
          <span className="h-px w-10 bg-primary/30" />
          <span
            className="font-assistant text-[12px] tracking-wide uppercase font-semibold"
            style={{ color: "var(--color-primary)" }}
          >
            · מוכנים להתחיל? ·
          </span>
          <span className="h-px w-10 bg-primary/30" />
        </div>

        <h2 className="font-serif-display text-3xl md:text-4xl text-foreground leading-tight mb-8">
          הדרך הקצרה ביותר לפינוק
          <br />
          שאתם יכולים לאכול בלב שקט.
        </h2>

        <ol className="space-y-3 mb-10 max-w-md mx-auto">
          {STEPS.map((step, i) => (
            <li
              key={step}
              className="flex items-center gap-4 font-assistant text-sm md:text-base text-foreground/80"
            >
              <span
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-white font-bold shrink-0"
                style={{ background: "var(--color-primary)" }}
              >
                {i + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>

        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
          <a
            href={JOTFORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-assistant font-bold px-8 py-3.5 rounded-full text-white shadow-organic w-full sm:w-auto text-center transition-all duration-300 hover:-translate-y-0.5"
            style={{
              background:
                "linear-gradient(135deg, var(--color-primary) 0%, var(--color-leaf-green) 100%)",
            }}
          >
            הזמינו בטופס ↗
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-assistant font-bold px-8 py-3.5 rounded-full bg-transparent w-full sm:w-auto text-center transition-all duration-300 hover:bg-primary/5"
            style={{
              color: "var(--color-primary)",
              border: "1.5px solid var(--color-primary)",
            }}
          >
            שאלו בוואטסאפ →
          </a>
        </div>

        <div className="font-assistant text-xs text-foreground/50 mt-8">
          משלוחים ל: רעננה · כפר סבא · הוד השרון · רמת השרון · הרצליה
        </div>
      </motion.div>
    </section>
  );
}
```

- [ ] **Step 5.2: Build check**

```bash
npm run build
```

Expected: 0 errors.

- [ ] **Step 5.3: Commit**

```bash
git add components/OrderCTA.tsx
git commit -m "feat(cta): add OrderCTA section with JotForm + WhatsApp"
```

---

## Task 6: SiteFooter component

Three-column footer per §8.8. Column 1: contact info (phone, WhatsApp, optionally email). Column 2: social (Instagram active, Facebook disabled placeholder). Column 3: info links (delivery, FAQ dead anchor, terms dead anchor). Brand line at the top, copyright at the bottom.

**Files:**
- Create: `components/SiteFooter.tsx`

- [ ] **Step 6.1: Write the component**

Create `components/SiteFooter.tsx` with the following exact content:

```tsx
"use client";

const WHATSAPP_URL = "https://wa.me/972544953990";
const WHATSAPP_DISPLAY = "054-495-3990";
const INSTAGRAM_URL = "https://www.instagram.com/hannyshalev/";

export function SiteFooter() {
  return (
    <footer
      className="mt-10 pt-16 pb-8 px-4"
      style={{
        background: "rgba(45, 90, 39, 0.04)",
        borderTop: "1px solid rgba(45, 90, 39, 0.1)",
      }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Brand row */}
        <div className="text-center mb-12">
          <div
            className="font-assistant font-black text-2xl mb-1"
            style={{ color: "var(--color-primary)" }}
          >
            קפואים מהבית 🩵❄️
          </div>
          <div className="font-assistant text-sm text-foreground/60">
            אוכל ביתי מיצרנים קטנים בישראל
          </div>
        </div>

        {/* 3 columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Contact */}
          <div>
            <h3
              className="font-assistant font-bold text-sm mb-4 uppercase tracking-wide"
              style={{ color: "var(--color-primary)" }}
            >
              צרו קשר
            </h3>
            <ul className="space-y-2 font-assistant text-sm text-foreground/70">
              <li className="flex items-center gap-2">
                <span aria-hidden>📞</span>
                <a href={`tel:+972544953990`} className="hover:text-primary">
                  {WHATSAPP_DISPLAY}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <span aria-hidden>💬</span>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary"
                >
                  שלחו הודעה בוואטסאפ
                </a>
              </li>
            </ul>
          </div>

          {/* Follow */}
          <div>
            <h3
              className="font-assistant font-bold text-sm mb-4 uppercase tracking-wide"
              style={{ color: "var(--color-primary)" }}
            >
              עקבו
            </h3>
            <ul className="space-y-2 font-assistant text-sm text-foreground/70">
              <li className="flex items-center gap-2">
                <span aria-hidden>📸</span>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary"
                >
                  Instagram
                </a>
              </li>
              <li className="flex items-center gap-2 text-foreground/40">
                <span aria-hidden>📘</span>
                <span>Facebook (בקרוב)</span>
              </li>
            </ul>
          </div>

          {/* Info */}
          <div>
            <h3
              className="font-assistant font-bold text-sm mb-4 uppercase tracking-wide"
              style={{ color: "var(--color-primary)" }}
            >
              מידע
            </h3>
            <ul className="space-y-2 font-assistant text-sm text-foreground/70">
              <li>
                <a href="#order" className="hover:text-primary">
                  איסוף ומשלוח
                </a>
              </li>
              <li className="text-foreground/40">שאלות נפוצות (בקרוב)</li>
              <li className="text-foreground/40">תנאי שימוש (בקרוב)</li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div
          className="pt-8 text-center font-assistant text-xs text-foreground/50"
          style={{ borderTop: "1px solid rgba(45, 90, 39, 0.08)" }}
        >
          © 2026 קפואים מהבית · חני שלו · כל הזכויות שמורות
          <div className="mt-1">נבנה באהבה 🌱</div>
        </div>
      </div>
    </footer>
  );
}
```

- [ ] **Step 6.2: Build check**

```bash
npm run build
```

Expected: 0 errors.

- [ ] **Step 6.3: Commit**

```bash
git add components/SiteFooter.tsx
git commit -m "feat(footer): add SiteFooter with contact, social, info columns"
```

---

## Task 7: WhyUsSection — rename CourseModules → WhyUsSection, trim to 4 cards

The current `CourseModules.tsx` has 6 cards with numbered "יתרון_01" headers and oversized faded numbers inside each card — all synthwave-era. Replace it with 4 clean cards in a 2×2 grid per §8.5. Delete the old file at the end of this task.

**Files:**
- Create: `components/WhyUsSection.tsx`
- Delete (at end): `components/CourseModules.tsx`

- [ ] **Step 7.1: Write the new `WhyUsSection.tsx`**

Create `components/WhyUsSection.tsx` with the following exact content:

```tsx
"use client";

import { motion } from "framer-motion";

interface Value {
  icon: string;
  title: string;
  body: string;
}

const VALUES: Value[] = [
  {
    icon: "🇮🇱",
    title: "100% כחול־לבן",
    body: "כל המוצרים מיוצרים בישראל על ידי יצרני בוטיק נבחרים אישית על ידי חני.",
  },
  {
    icon: "👐",
    title: "עבודת יד",
    body: "אין כאן שום דבר מייצור המוני. כל עוגה, כל מאפה, כל בייגל — נעשו ביד של אדם אמיתי.",
  },
  {
    icon: "🔬",
    title: "קיטו אמיתי",
    body: "לא \"דל סוכר\" ולא \"ללא תוספת סוכר\". 0 סוכרים פשוטים. מתאים לסוכרתיים ולקיטוגנים אמיתיים.",
  },
  {
    icon: "🚚",
    title: "ישר למקפיא",
    body: "איסוף ממרכז חלוקה בשרון או משלוח אישי לערי הסביבה. תוך ~48 שעות מההזמנה.",
  },
];

export function WhyUsSection() {
  return (
    <section id="why-us" className="py-28 px-4 max-w-5xl mx-auto">
      {/* Section label */}
      <motion.div
        className="flex items-center justify-center gap-4 mb-6"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <span className="h-px flex-1 max-w-16 bg-primary/30" />
        <span
          className="font-assistant text-[12px] tracking-wide uppercase font-semibold"
          style={{ color: "var(--color-primary)" }}
        >
          · הערכים שלנו ·
        </span>
        <span className="h-px flex-1 max-w-16 bg-primary/30" />
      </motion.div>

      <motion.h2
        className="font-serif-display text-4xl md:text-5xl text-center mb-16 text-foreground"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        למה לבחור בקפואים מהבית?
      </motion.h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {VALUES.map((value, i) => (
          <motion.div
            key={value.title}
            className="rounded-2xl p-7 bg-white transition-all duration-300"
            style={{
              border: "1px solid rgba(45, 90, 39, 0.1)",
            }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            whileHover={{
              borderColor: "var(--color-primary)",
              y: -3,
            }}
          >
            <div className="text-4xl mb-4" aria-hidden>
              {value.icon}
            </div>
            <h3
              className="font-bold text-xl mb-2"
              style={{ color: "var(--color-primary)" }}
            >
              {value.title}
            </h3>
            <p className="font-assistant text-sm md:text-base text-foreground/70 leading-relaxed">
              {value.body}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 7.2: Build check — both files exist, nothing imports the new one yet**

```bash
npm run build
```

Expected: 0 errors. `CourseModules.tsx` is still imported by `app/page.tsx` so do NOT delete it yet — deletion happens in Task 12 after `page.tsx` is rewired.

- [ ] **Step 7.3: Commit**

```bash
git add components/WhyUsSection.tsx
git commit -m "feat(why-us): add WhyUsSection (4 values cards)"
```

---

## Task 8: Rewrite HeroSection per §8.1

Replace the entire current hero body: new serif headline, new sub, two CTAs (JotForm + WhatsApp), and a floating 3-product strip below the CTAs using the `mini` variant of `ProductCard` pointing to `#products`. Drop the `גללו למטה` scroll indicator.

**Files:**
- Modify: `components/HeroSection.tsx` (full rewrite, preserve filename)

- [ ] **Step 8.1: Rewrite the file**

Overwrite the entire content of [components/HeroSection.tsx](components/HeroSection.tsx) with:

```tsx
"use client";

import { motion } from "framer-motion";
import { ProductCard } from "./ProductCard";
import { productById } from "@/lib/products";

const JOTFORM_URL = "https://www.jotform.com/form/242925242856058";
const WHATSAPP_URL = "https://wa.me/972544953990";

const STRIP_PRODUCT_IDS = [
  "red-velvet-lulu",
  "halva-ice-cream-monk",
  "burekas-cheese-galit",
];

export function HeroSection() {
  const stripProducts = STRIP_PRODUCT_IDS
    .map((id) => productById(id))
    .filter((p): p is NonNullable<ReturnType<typeof productById>> => Boolean(p));

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4 text-center organic-gradient pt-24 pb-20"
    >
      {/* Organic background shapes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute -top-20 -right-20 w-96 h-96 bg-secondary/30 rounded-full blur-3xl"
          animate={{ scale: [1, 1.2, 1], x: [0, 50, 0], y: [0, 30, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-20 -left-20 w-96 h-96 bg-accent/20 rounded-full blur-3xl"
          animate={{ scale: [1, 1.1, 1], x: [0, -30, 0], y: [0, 50, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto w-full">
        {/* Tiny label */}
        <motion.div
          className="flex items-center justify-center gap-3 mb-6"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <span className="h-px w-10 bg-primary/30" />
          <span className="font-assistant text-[12px] tracking-wide uppercase text-primary font-semibold">
            · יצרנים קטנים · כחול־לבן · איכות ·
          </span>
          <span className="h-px w-10 bg-primary/30" />
        </motion.div>

        {/* Headline (serif) */}
        <motion.h1
          className="font-serif-display text-4xl md:text-6xl lg:text-7xl leading-tight mb-6 text-foreground"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          סוף סוף פינוק שאפשר
          <br />
          <span style={{ color: "var(--color-primary)" }}>
            לאכול בלב שקט.
          </span>
        </motion.h1>

        {/* Sub */}
        <motion.p
          className="text-foreground/70 text-lg md:text-xl mb-10 leading-relaxed max-w-2xl mx-auto font-assistant"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          עוגות, גלידה ומאפים בעבודת יד — ללא סוכר, ללא קמח, טעם של פעם.
        </motion.p>

        {/* CTA pair */}
        <motion.div
          className="flex flex-col sm:flex-row gap-3 justify-center items-center mb-16"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8 }}
        >
          <a
            href={JOTFORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-assistant text-base md:text-lg font-bold px-10 py-4 rounded-full text-white shadow-organic w-full sm:w-auto text-center transition-all duration-300 hover:-translate-y-0.5"
            style={{
              background:
                "linear-gradient(135deg, var(--color-primary) 0%, var(--color-leaf-green) 100%)",
            }}
          >
            הזמינו עכשיו בטופס ↗
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-assistant text-base md:text-lg font-bold px-10 py-4 rounded-full w-full sm:w-auto text-center bg-transparent transition-all duration-300 hover:bg-primary/5"
            style={{
              color: "var(--color-primary)",
              border: "1.5px solid var(--color-primary)",
            }}
          >
            שלחו הודעה בוואטסאפ →
          </a>
        </motion.div>

        {/* Floating product strip — scrolls to #products on click */}
        <motion.div
          className="grid grid-cols-3 gap-3 sm:gap-4 max-w-md mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
        >
          {stripProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              variant="mini"
              href="#products"
              target="_self"
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
```

- [ ] **Step 8.2: Build check**

```bash
npm run build
```

Expected: 0 errors. The hero still imports and works even though `page.tsx` hasn't changed yet — the updated hero replaces the old one in place.

- [ ] **Step 8.3: Commit**

```bash
git add components/HeroSection.tsx
git commit -m "feat(hero): rewrite hero with serif headline, 2 CTAs, product strip"
```

---

## Task 9: Rewrite ProblemSection as 3 audience cards per §8.3

Replace the current 3 pain-point cards (with big faded 01/02/03 numbers + accent bar) with 3 audience cards: קיטו / סוכרתיים / משפחה. Clean Minimal card style — icon, title, body. Keep the file at `components/ProblemSection.tsx` and the export name `ProblemSection` so `app/page.tsx` doesn't need an import rename in this task.

**Files:**
- Modify: `components/ProblemSection.tsx` (full rewrite, preserve filename and export name)

- [ ] **Step 9.1: Rewrite the file**

Overwrite the entire content of [components/ProblemSection.tsx](components/ProblemSection.tsx) with:

```tsx
"use client";

import { motion } from "framer-motion";

interface Audience {
  icon: string;
  title: string;
  body: string;
}

const AUDIENCES: Audience[] = [
  {
    icon: "👩‍⚕️",
    title: "אתם על קיטו",
    body: "נמאס לכם לוותר על פינוקים? כאן תמצאו עשרות עוגות ומאפים טעימים באמת — בלי להפר את המצב הקיטוגני.",
  },
  {
    icon: "🩸",
    title: "אתם סוכרתיים",
    body: "כל מוצר שאנחנו מוכרים מתאים לתזונה דלת פחמימות. קינוח שלא מקפיץ את רמות הסוכר — סוף סוף.",
  },
  {
    icon: "👨‍👩‍👧",
    title: "אתם מחפשים פינוק למשפחה",
    body: "עוגות יום הולדת, מאפים לארוחות בוקר, פינוקים לילדים — בלי סוכר לבן, בלי להתנצל.",
  },
];

export function ProblemSection() {
  return (
    <section id="audience" className="py-28 px-4 max-w-5xl mx-auto">
      {/* Section label */}
      <motion.div
        className="flex items-center justify-center gap-4 mb-6"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <span className="h-px flex-1 max-w-16 bg-primary/30" />
        <span
          className="font-assistant text-[12px] tracking-wide uppercase font-semibold"
          style={{ color: "var(--color-primary)" }}
        >
          · הסקציה הזאת בשבילכם ·
        </span>
        <span className="h-px flex-1 max-w-16 bg-primary/30" />
      </motion.div>

      <motion.h2
        className="font-serif-display text-3xl md:text-4xl lg:text-5xl text-center mb-16 text-foreground leading-tight max-w-3xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        אם אתם מזהים את עצמכם באחד מהתיאורים האלה — אתם במקום הנכון.
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {AUDIENCES.map((audience, i) => (
          <motion.div
            key={audience.title}
            className="rounded-2xl p-7 bg-white transition-all duration-300"
            style={{ border: "1px solid rgba(45, 90, 39, 0.1)" }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            whileHover={{
              borderColor: "var(--color-primary)",
              y: -3,
            }}
          >
            <div className="text-4xl mb-4" aria-hidden>
              {audience.icon}
            </div>
            <h3
              className="font-bold text-xl mb-2"
              style={{ color: "var(--color-primary)" }}
            >
              {audience.title}
            </h3>
            <p className="font-assistant text-sm md:text-base text-foreground/70 leading-relaxed">
              {audience.body}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 9.2: Build check**

```bash
npm run build
```

Expected: 0 errors.

- [ ] **Step 9.3: Commit**

```bash
git add components/ProblemSection.tsx
git commit -m "feat(audience): rewrite ProblemSection as 3 audience cards"
```

---

## Task 10: Testimonials refresh per §8.6

Strip the synthwave-era `USER_001` / `מאומת ✓` / `לקוח מאושר` top bar and the giant faded quote mark. Replace the 3 existing testimonial quotes with the placeholder trio tied to the 3 audiences (marked with `// TODO` so future replacement is obvious).

**Files:**
- Modify: `components/Testimonials.tsx` (full rewrite, preserve filename and export name)

- [ ] **Step 10.1: Rewrite the file**

Overwrite the entire content of [components/Testimonials.tsx](components/Testimonials.tsx) with:

```tsx
"use client";

import { motion } from "framer-motion";

interface Testimonial {
  name: string;
  city: string;
  role: string;
  text: string;
}

// TODO: replace with real quotes once חני collects 3 real customer testimonials
const TESTIMONIALS: Testimonial[] = [
  {
    name: "מיכל ל.",
    city: "רעננה",
    role: "אמא לשלושה על קיטו",
    text:
      "סוף סוף יכולתי להזמין עוגת יום הולדת לילד שלי בלי לפחד. הרד ולווט של לולו פשוט מדהים — אף אחד לא האמין שאין סוכר.",
  },
  {
    name: "יוסי ש.",
    city: "הוד השרון",
    role: "סוכרתי סוג 2",
    text:
      "גיליתי את MonkPureKeto דרך חני ומאז אני לא חוזר לגלידה רגילה. הסוכר שלי ביציבות הכי טובה שהייתה לי אי פעם.",
  },
  {
    name: "דנה ב.",
    city: "כפר סבא",
    role: "קיטו + משפחה",
    text:
      "הבורקיטס של גלית & גלבוע הצילו לי את ארוחות הבוקר. הילדים לא מרגישים שום הבדל, ואני רגועה שאני לא פוגעת באף אחד.",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-28 px-4 max-w-5xl mx-auto">
      {/* Section label */}
      <motion.div
        className="flex items-center justify-center gap-4 mb-6"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <span className="h-px flex-1 max-w-16 bg-primary/30" />
        <span
          className="font-assistant text-[12px] tracking-wide uppercase font-semibold"
          style={{ color: "var(--color-primary)" }}
        >
          · ביקורות ·
        </span>
        <span className="h-px flex-1 max-w-16 bg-primary/30" />
      </motion.div>

      <motion.h2
        className="font-serif-display text-4xl md:text-5xl text-center mb-3 text-foreground"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        מה הלקוחות שלנו מספרים.
      </motion.h2>

      <motion.p
        className="text-center font-assistant text-sm mb-14 text-foreground/60"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
      >
        על סמך ביקורות מלקוחות בישראל.
      </motion.p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {TESTIMONIALS.map((t, i) => (
          <motion.div
            key={t.name}
            className="rounded-2xl p-7 bg-white transition-all duration-300 flex flex-col"
            style={{ border: "1px solid rgba(45, 90, 39, 0.1)" }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            whileHover={{
              borderColor: "var(--color-primary)",
              y: -3,
            }}
          >
            <p className="font-assistant text-sm md:text-base leading-relaxed text-foreground/80 mb-5 flex-1">
              &ldquo;{t.text}&rdquo;
            </p>
            <footer
              className="pt-4"
              style={{ borderTop: "1px solid rgba(45, 90, 39, 0.08)" }}
            >
              <div
                className="font-bold text-sm"
                style={{ color: "var(--color-primary)" }}
              >
                {t.name}
                <span className="font-normal text-foreground/50">
                  {" "}· {t.city}
                </span>
              </div>
              <div className="font-assistant text-[11px] text-foreground/50 uppercase tracking-wide mt-0.5">
                {t.role}
              </div>
            </footer>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 10.2: Build check**

```bash
npm run build
```

Expected: 0 errors.

- [ ] **Step 10.3: Commit**

```bash
git add components/Testimonials.tsx
git commit -m "feat(testimonials): strip synthwave labels, refresh copy"
```

---

## Task 11: SiteHeader refresh per §8.0

Update the nav to 4 links (`בית · עלינו · המוצרים · הזמנה` → `#hero · #about · #products · #order`), change the CTA from a `#lead-form` anchor to an external JotForm link that opens in a new tab.

**Files:**
- Modify: `components/SiteHeader.tsx`

- [ ] **Step 11.1: Rewrite the file**

Overwrite the entire content of [components/SiteHeader.tsx](components/SiteHeader.tsx) with:

```tsx
"use client";

const JOTFORM_URL = "https://www.jotform.com/form/242925242856058";

const navLinks = [
  { label: "בית", href: "#hero" },
  { label: "עלינו", href: "#about" },
  { label: "המוצרים", href: "#products" },
  { label: "הזמנה", href: "#order" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="absolute inset-0 bg-background/80 backdrop-blur-md" />

      <div className="relative mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        {/* Right: Brand */}
        <a href="#hero" className="flex flex-col leading-none gap-0.5 select-none">
          <span className="font-assistant text-[11px] tracking-wide uppercase text-secondary font-medium">
            פינוקים ביתיים
          </span>
          <span className="font-assistant font-black text-2xl tracking-tight text-primary">
            קפואים מהבית
          </span>
        </a>

        {/* Center: nav links */}
        <nav aria-label="ניווט ראשי" className="hidden gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative text-[15px] font-medium text-foreground/60 hover:text-primary transition-colors duration-300 py-1.5"
            >
              {link.label}
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 h-px w-0 group-hover:w-full transition-all duration-300 ease-out bg-primary" />
            </a>
          ))}
        </nav>

        {/* Left: CTA → JotForm (new tab) */}
        <a
          href={JOTFORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="font-assistant text-sm font-bold px-6 py-2.5 rounded-full bg-primary text-white transition-all duration-300 hover:bg-leaf-green shadow-organic"
        >
          הזמינו עכשיו
        </a>
      </div>
    </header>
  );
}
```

Note: the unused `cn` import from the old version is removed.

- [ ] **Step 11.2: Build check**

```bash
npm run build
```

Expected: 0 errors.

- [ ] **Step 11.3: Commit**

```bash
git add components/SiteHeader.tsx
git commit -m "feat(header): 4-link nav + external JotForm CTA"
```

---

## Task 12: Assemble `app/page.tsx`, delete CourseModules, final verification

Wire everything together in `app/page.tsx` with the 9-section order from §7, delete the now-orphan `components/CourseModules.tsx`, run a final build + `npm run dev` smoke test, then prepare the branch for merging back to `main`.

**Files:**
- Modify: `app/page.tsx`
- Delete: `components/CourseModules.tsx`

- [ ] **Step 12.1: Rewrite `app/page.tsx`**

Overwrite the entire content of [app/page.tsx](app/page.tsx) with:

```tsx
import { SiteHeader } from "@/components/SiteHeader";
import { HeroSection } from "@/components/HeroSection";
import { AboutHani } from "@/components/AboutHani";
import { ProblemSection } from "@/components/ProblemSection";
import { ProductsSection } from "@/components/ProductsSection";
import { WhyUsSection } from "@/components/WhyUsSection";
import { Testimonials } from "@/components/Testimonials";
import { OrderCTA } from "@/components/OrderCTA";
import { SiteFooter } from "@/components/SiteFooter";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <AboutHani />
        <ProblemSection />
        <ProductsSection />
        <WhyUsSection />
        <Testimonials />
        <OrderCTA />
      </main>
      <SiteFooter />
    </>
  );
}
```

- [ ] **Step 12.2: Delete the orphan `CourseModules.tsx`**

`page.tsx` no longer imports it. Delete it:

```bash
rm components/CourseModules.tsx
```

- [ ] **Step 12.3: Final build**

```bash
npm run build
```

Expected: 0 errors, 0 TypeScript errors, static export to `out/` succeeds. The `<img>` warning from `AboutHani` is expected and fine.

- [ ] **Step 12.4: Smoke test in the browser**

Start the dev server:

```bash
npm run dev
```

Open `http://localhost:3000` and verify each item:

- [ ] **Hero**: serif headline "סוף סוף פינוק שאפשר / לאכול בלב שקט." renders, two CTA buttons side-by-side, 3 mini product cards below. Click each CTA in a new tab: primary goes to `jotform.com/form/242925242856058`, secondary goes to `wa.me/972544953990`. Click a mini product card — page smooth-scrolls to the Products section.
- [ ] **Header nav**: all 4 links (`בית · עלינו · המוצרים · הזמנה`) scroll to their targets smoothly. Header CTA opens JotForm in a new tab.
- [ ] **AboutHani**: photo placeholder tile reads "תמונה של חני" (there is no `hani.jpg` yet). Text column reads on the left in RTL. 3 checkmark bullets render.
- [ ] **ProblemSection (audience)**: 3 cards — קיטו / סוכרתיים / משפחה — with icons and sage hover border.
- [ ] **ProductsSection**: 5 category blocks, each with a category header + 3 cards + "כל ה…" link. All 15 products render with correct name/producer/price/tags. Every card click opens JotForm in a new tab. Ice cream prices show the `/½ ליטר` suffix; fruit prices show `/ק״ג`. Bottom CTA button opens JotForm.
- [ ] **WhyUsSection**: 2×2 grid of 4 values cards (כחול־לבן / עבודת יד / קיטו אמיתי / ישר למקפיא).
- [ ] **Testimonials**: 3 cards, no `USER_001` / `מאומת ✓` labels anywhere.
- [ ] **OrderCTA**: cream card centered, 3 numbered steps, 2 CTA buttons, delivery-cities line at the bottom.
- [ ] **Footer**: 3 columns (contact / follow / info), brand line at top, copyright at bottom.
- [ ] **Mobile check**: resize the browser to ≤720px wide. Everything stacks vertically, no horizontal scroll, all text readable.

Stop the dev server (`Ctrl+C`) once verified.

- [ ] **Step 12.5: Commit**

```bash
git add app/page.tsx
git rm components/CourseModules.tsx
git commit -m "feat(page): assemble redesigned page + remove CourseModules"
```

- [ ] **Step 12.6: Optional — merge `feat/redesign-v1` back to `main`**

Only do this when the user explicitly asks to merge. Don't merge automatically. When asked:

```bash
git checkout main
git merge --no-ff feat/redesign-v1 -m "feat: v1 redesign for kfooim-mehabayit landing page"
git tag v1.0
```

Do not push without explicit user approval.

---

## Notes for the executing agent

- **Every task must end with a green `npm run build`.** If a build breaks, fix it in the same task before committing. Never commit a red build.
- **Don't use `<Image>` for `public/about/hani.jpg`.** The file doesn't exist yet and static export would fail at build time. Use the `<img>` + `onError` fallback pattern shown in Task 4.
- **Don't regenerate `lib/products.ts`** after Task 1 unless the user asks to change product data. It's the single source of truth.
- **Don't add `useEffect`, `useRef`, or any client-side data fetching.** This is a brochure. Framer Motion and one tiny `useState` in `AboutHani` are the only client state in the entire page.
- **Don't mock, stub, or skip** the browser smoke test in Task 12.4 — type checks don't catch RTL layout bugs, anchor scroll bugs, or wrong emojis.
- **Placeholder content is intentional** in testimonials, delivery cities, photo, bio. Don't replace it with invented detail — leave the `// TODO` comments.
- **All file edits use logical RTL properties** (`ms-`, `ps-`, `border-s`, `me-`, `pe-`, `border-e`). Never use `ml-`, `pl-`, `border-l`, `mr-`, `pr-`, `border-r`.
- **If you get stuck on a task**, stop and leave the branch in a clean committed state — do NOT leave a half-broken file committed.
