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

To preview the static `out/` export locally over HTTP:

```bash
npx serve out
```

`npm run build` runs:
1. `prebuild`: `scripts/build-image-manifest.mjs` and `scripts/check-placeholders.mjs`.
2. `next build`: compiles the static export into `out/`.
3. `postbuild`: `scripts/postbuild-export.mjs` flattens segment paths and verifies zero `{{TODO` or `TODO:` strings appear in `out/**/*.html`.

## Routes

- `/` — Home (overview, key savings, mill video, comparison, departments, 5 FAQs, CTA)
- `/humidification/` — Direct Humidification, Plant Modification, Nozzles & Pumps, Automation, Savings Estimator
- `/ro-plants/` — Classic RO / Water Guard RO (10–2,000 L/h), specifications, RO vs UV comparison
- `/gallery/` — Filterable photo & video showcase with lightbox
- `/contact/` — Enquiry form (Web3Forms + WhatsApp/Email fallback), contact cards, hours, map
- `/legal/` — Terms & Conditions, Privacy Policy, Disclaimer, Warranty & Service Policy

## Adding Nozzle or Hero Photos (`public/images/real/`)

- **Fog nozzles (automatic):** Place `.webp` files named `nozzle-*.webp` (e.g., `nozzle-01.webp`, `nozzle-02.webp`, `nozzle-03.webp`) inside `public/images/real/` and run `npm run build`.
  - Gallery automatically shows them under the **Nozzles** filter (`Fog nozzle`).
  - `/humidification/#nozzles-and-pumps` displays them alongside `pump-01.webp`.
  - Home displays the Nozzle Showcase automatically once at least 3 `nozzle-*.webp` files are present.
- **Hero photo (optional):** Add `public/images/real/hero-mill.webp`.

## Configuration & Environment

- Business details, phones, emails, hours, and `{{TODO}}` owner placeholders live in `src/config/site.ts` (unconfirmed placeholders are hidden automatically).
- Content data files live in `src/data/` (`humidification.ts`, `ro-plants.ts`, `gallery.ts`, `faq.ts`, `navigation.ts`).
- Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_WEB3FORMS_KEY` and `NEXT_PUBLIC_SITE_URL` before building for deployment.

## Deployment

Upload the contents of `out/` to Hostinger / cPanel `public_html/`, or connect the repository to Netlify (`npm run build`, publish `out`) or Vercel.
