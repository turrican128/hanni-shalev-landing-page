# CLAUDE.md — קפואים מהבית

## Project Overview

Static RTL Hebrew landing page for **קפואים מהבית** — a small Israeli business selling handmade frozen food from small producers (including keto and diabetic-friendly categories). The page showcases the brand and sends visitors to an external JotForm order form and a WhatsApp contact.

Owner: חני שלו. Fulfillment: self-pickup from Kfar Saba, by prior coordination.

## Tech Stack

- **Next.js 16** (App Router) + TypeScript
- **Tailwind CSS v4** — config lives in `app/globals.css` using `@theme {}` blocks. There is NO `tailwind.config.ts`.
- **shadcn/ui v4** — Tailwind v4 compatible. Components in `components/ui/`
- **Framer Motion v12** — scroll animations (`whileInView`)
- **Static export** → `out/` directory (`output: "export"` in next.config.ts)
- **Hosting:** GitHub Pages via GitHub Actions

## Commands

```bash
npm run dev     # dev server at http://localhost:3000
npm run build   # static export to out/
```

## Environment Variables

`.env.local` (not committed):
```
NEXT_PUBLIC_BASE_PATH=   # empty in dev, /repo-name in prod
```

## External Integrations

- **Order form:** https://www.jotform.com/form/242925242856058 (JotForm, managed by owner)
- **WhatsApp:** `+972 54-495-3990` → `https://wa.me/972544953990`
- **Product images:** `public/products/` (sourced manually from owner's Facebook/Instagram)

The site does NOT collect leads or orders itself. Every CTA links out to JotForm or WhatsApp.

## Architecture

```
app/
  layout.tsx        RTL (dir="rtl"), Hebrew metadata, Google Fonts via <link>
  page.tsx          Assembles all sections
  globals.css       Tailwind v4 @theme{} tokens + utility classes

components/
  SiteHeader.tsx        Sticky header with brand + nav + CTA
  HeroSection.tsx       Opening pitch + primary CTA
  ProblemSection.tsx    Why we exist / who we serve
  CourseModules.tsx     Brand values / "why us" cards (to be renamed)
  Testimonials.tsx      Customer reviews
  ui/                   shadcn primitives

public/
  products/             Product images from social media

.github/workflows/deploy.yml   GitHub Actions: build → deploy
```

## Key Conventions

- All animated components are `"use client"` (Framer Motion requires it)
- RTL-aware CSS: use logical properties (`border-s`, `ps-`, `ms-`) not directional (`border-r`, `pr-`, `mr-`)
- Theme colors live in `app/globals.css` under `@theme { ... }`: `--color-primary` (Deep Forest Green), `--color-secondary` (Sage), `--color-accent` (Terracotta), `--color-leaf-green`
- `suppressHydrationWarning` on `<body>` to suppress browser extension conflicts
- Stable `key` props on list items (use content, not index)
- All user-facing copy is Hebrew
