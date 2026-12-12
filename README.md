# Classic Fogg Equipments (Durga Filter) — Website

Static Next.js (App Router, TypeScript, Tailwind CSS) website for **Classic Fogg Equipments (Durga Filter)** in Coimbatore, Tamil Nadu — showcasing **HUMIFOGG Systems** and **Classic RO / Water Guard RO** plants.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Build Static Export (`out/`)

```bash
npx tsc --noEmit
npm run lint
npm run build
```

`npm run build` automatically runs:
1. `prebuild`:
   - `scripts/build-image-manifest.mjs` — resolves each image slot (`real/<id>.webp` → `stock/<id>.webp` → placeholder) into `src/data/image-manifest.json`.
   - `scripts/check-placeholders.mjs` — ensures no `{{TODO` or `TODO:` strings exist in previously exported HTML.
2. `next build` — produces the static export in `out/`.
3. `scripts/postbuild-export.mjs` — flattens Next.js 16 segment `.txt` paths and runs `scripts/check-placeholders.mjs` on the newly generated `out/` HTML.

## How to Replace Stock Photos with Real Client Photos

1. Prepare each photo as `.webp` under **250 KB** (`1600 px` wide for hero/installations, `1000 × 1000 px` for equipment/RO units).
2. Drop the files into `public/images/real/` using the exact filenames listed in `public/images/real/README.md` (for example: `public/images/real/hero-mill.webp`, `public/images/real/nozzle-01.webp`).
3. Run `npm run build`. `scripts/build-image-manifest.mjs` automatically prioritizes `public/images/real/` over `public/images/stock/` with zero component code changes.
4. Stock photo attributions are tracked in `public/images/CREDITS.md`.

## Editing Content & Business Details

- **Business Identity, Phones, Emails, Address, Hours, Map URL & Feature Flags:** `src/config/site.ts`
  - Includes `features.showClients` (`false` by default until real client testimonials are approved).
  - Unconfirmed `{{TODO}}` fields are automatically hidden from rendered pages and never shown to visitors.
- **Humidification Pages, Specs & Comparisons:** `src/data/humidification.ts`
- **Classic RO Models, Specs & RO vs UV Table:** `src/data/ro-plants.ts`
- **Industries Served:** `src/data/industries.ts`
- **Gallery Items & Captions:** `src/data/gallery.ts`
- **FAQ Questions & Answers:** `src/data/faq.ts`
- **Navigation & Footer Links:** `src/data/navigation.ts`
- **Legal Pages:** `/terms`, `/privacy`, `/disclaimer`, `/warranty-service`

## Contact Form Setup (Web3Forms)

1. Create a free access key at Web3Forms for your destination email.
2. Copy `.env.example` to `.env.local` and set:
   ```env
   NEXT_PUBLIC_WEB3FORMS_KEY=your_web3forms_access_key
   NEXT_PUBLIC_SITE_URL=https://classicfogg.in
   ```
3. Rebuild (`npm run build`) before deploying `out/`. Even without a key or offline, visitors are given pre-filled **Send on WhatsApp** and **Email us** fallbacks.

## Deployment

Upload or connect the generated `out/` folder (or repository with `npm run build` and publish directory `out`):

- **Netlify:** Build command `npm run build`, Publish directory `out`
- **Vercel:** Framework Preset `Next.js`
- **Hostinger / cPanel:** Run `npm run build` locally and upload the contents of `out/` into `public_html/`
