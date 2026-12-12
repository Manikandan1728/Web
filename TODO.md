# Pending Owner Items (`{{TODO}}`)

All unconfirmed items below are hidden from visitor-facing pages until filled in `src/config/site.ts`. Build-time verification (`scripts/check-placeholders.mjs`) ensures zero `{{TODO` or `TODO:` strings appear in `out/**/*.html`.

## 1. Business Identity & Contact (`src/config/site.ts`)
- [x] **Working hours:** Confirmed (`Monday – Saturday, 9:00 AM – 6:00 PM. Sunday closed.`)
- [x] **Google Map:** Keyless address-based embed added (`siteConfig.googleMapsEmbedUrl`) — replace with exact Google Business Profile embed URL if desired.
- [ ] **Year established:** `siteConfig.todos.yearEstablished`
- [ ] **Proprietor name:** `siteConfig.todos.proprietorName`
- [ ] **GSTIN:** `siteConfig.todos.gstin`
- [ ] **Number of installations:** `siteConfig.todos.installationsCount`
- [ ] **Geo coordinates:** `siteConfig.todos.geoLatitude` & `siteConfig.todos.geoLongitude` (added to `LocalBusiness` JSON-LD once filled)
- [ ] **Production domain name:** `siteConfig.todos.domainName` & `NEXT_PUBLIC_SITE_URL`
- [ ] **Client ownership confirmation:** Set `siteConfig.features.confirmedOwnProjects: true` when ready to label verified photos as client projects
- [ ] **Clients / Testimonials:** Set `siteConfig.features.showClients: true` when real client names are approved

## 2. Legal Page Review (`src/app/legal/page.tsx`)
- [ ] Have the owner / legal advisor review `/legal/` (`#terms`, `#privacy`, `#disclaimer`, `#warranty-service`) before launch.

## 3. Environment Variables (`.env.local`)
- [ ] Set `NEXT_PUBLIC_WEB3FORMS_KEY` for live email delivery from `/contact/`
- [ ] Set `NEXT_PUBLIC_SITE_URL` to your live production domain

## 4. Real Photos (`public/images/real/`)
Four real client photos (`pump-01.webp`, `ro-plant-01.webp`, `ro-plant-02.webp`, `ro-plant-03.webp`) and 3 videos (`public/videos/`) are active.

- **Nozzle photos (automatic):** Drop any unedited WebP files named `nozzle-*.webp` (e.g. `nozzle-01.webp`, `nozzle-02.webp`, `nozzle-03.webp`) into `public/images/real/` and run `npm run build`:
  - Gallery automatically shows them under the **Nozzles** filter (`Fog nozzle`).
  - Humidification **Nozzles & Pumps** section displays them automatically.
  - Home displays the **Nozzle Showcase** automatically once at least 3 `nozzle-*.webp` files are present.
- [ ] Optional hero photo: `public/images/real/hero-mill.webp`
- [ ] Logo file: `public/logo.svg` (replace if client supplies official artwork)
