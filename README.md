# קפואים מהבית — Landing Page

Static RTL Hebrew landing page for **קפואים מהבית**, a small Israeli business selling handmade frozen food from small producers. Deployed to GitHub Pages.

## Tech Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS v4 (config in `app/globals.css`)
- shadcn/ui v4 + Framer Motion v12
- Static export → GitHub Pages

## Development

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static export to ./out
```

## Environment

Copy `.env.example` to `.env.local` and set:

```
NEXT_PUBLIC_BASE_PATH=   # empty locally, /repo-name on GitHub Pages
```

## External integrations

- **Order form:** JotForm (managed by owner)
- **WhatsApp:** `+972 54-495-3990`
- **Product images:** drop into `public/products/`

The site is a static brochure — it doesn't collect orders itself. Every CTA links out to JotForm or WhatsApp.
