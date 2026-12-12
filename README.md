# Classic Fogg & Aircool Systems — Website

Static Next.js (App Router, TypeScript, Tailwind CSS) website for **Classic Fogg & Aircool Systems** in Peelamedu, Coimbatore, Tamil Nadu (GSTIN: `33AQWPV9176A1Z7`) — showcasing **HUMIFOGG Systems** and **Classic RO / Water Guard RO** plants.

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

Preview the exported `out/` site locally over HTTP:

```bash
npx serve out
```

## Routes

- `/` — Home
- `/humidification/` — Direct Humidification, Plant Modification, Nozzles & Pumps, Automation, Savings Estimator
- `/ro-plants/` — Classic RO / Water Guard RO (10–2,000 L/h), photo gallery, specifications, RO vs UV table
- `/gallery/` — Filterable photo & video showcase with lightbox
- `/contact/` — Enquiry form (Web3Forms + WhatsApp/Email fallback), GSTIN business card, hours, map
- `/legal/` — Terms & Conditions, Privacy Policy, Disclaimer, Warranty & Service Policy

## Adding Photos or Videos Automatically

- Place verified `.webp` files in `public/images/real/`:
  - `ro-plant-*.webp` automatically appear in the Home & RO Plants showcase galleries and Gallery (**RO Plants** filter).
  - `nozzle-*.webp` automatically appear in Gallery (**Nozzles** filter), `/humidification/#nozzles-and-pumps`, and Home's Nozzle Showcase once at least 3 files exist.
- Place `.mp4` videos (with optional matching `-poster.webp`) in `public/videos/` — they automatically populate the Home video switcher and Gallery.
- Run `npm run build` after adding files to refresh `src/data/image-manifest.json`.

## Configuration & Deployment

- Business details, GSTIN, phones, emails, hours, and `{{TODO}}` owner placeholders live in `src/config/site.ts`.
- Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_WEB3FORMS_KEY` and `NEXT_PUBLIC_SITE_URL`.
- Upload `out/` to Netlify, Vercel, or Hostinger / cPanel `public_html/`.
