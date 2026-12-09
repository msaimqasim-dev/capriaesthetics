# Capri Aesthetics — Client Review & Production Launch Checklist

This Phase 2 build is prepared for **controlled client design review**, not public production launch. Complete and sign off on every item below before removing staging indexation blocks.

## 1. Brand, Photography & Legal Rights
- [ ] Approve provisional wordmark logo or supply final SVG light/dark logo files.
- [ ] Confirm written commercial-use permission from Capri Wagenti and the original photographer for `public/images/provider/capri-wagenti-portrait.webp` (sourced from `https://www.instagram.com/p/DfYXnJHhoGE/`), and replace with the original uncompressed file if available.
- [ ] Review all stock photographs in `docs/asset-inventory.md`, verify photographer names on remaining curated Pexels listing pages, and confirm medical-advertising/sensitive-use suitability.
- [ ] Replace `public/images/editorial/clinic-experience.webp` with authorized clinic photography once affiliation is finalized.

## 2. Clinical, Compliance & Legal Review
- [ ] Review all homepage copy and treatment categories for clinical accuracy and scope-of-practice compliance (RN + FNP student; no independent prescribing claims).
- [ ] Confirm approved in-clinic and concierge treatment availability in `src/data/site.ts` (including whether `chemical-peels-concierge` stays hidden or becomes visible).
- [ ] Review and approve medical oversight and provider affiliation disclosures.
- [ ] Draft, approve, and publish required legal pages (currently shown as non-linked pending items in `src/components/Footer.tsx`):
  - [ ] Privacy Policy
  - [ ] Website Terms
  - [ ] Medical Disclaimer
  - [ ] Affiliate Disclosure

## 3. Business Information & Integrations (`src/data/site.ts`)
- [ ] Confirm Aesthetic Assets affiliation (`clinic.affiliationStatus = "confirmed"`), verified Scottsdale clinic address, clinic phone, Google Maps directions URL, and Capri-specific booking link.
- [ ] Populate booking URLs (`bookings.inClinic.url`, `bookings.concierge.url`, `bookings.virtual.url`, `bookings.events.url`).
- [ ] Populate confirmed professional email (`contact.email`) and business phone (`contact.phone`).
- [ ] Connect `contact.formEndpoint` to an approved, secure, privacy-compliant lead-management endpoint with server-side validation and spam protection.
- [ ] Remove the `"Design preview — backend pending"` hint (automatically disappears once `contact.formEndpoint` is non-null).
- [ ] Test end-to-end form submission and confirm no PII or health details are stored in `localStorage` or sent to analytics.

## 4. Analytics, SEO & Production Indexation
- [ ] After privacy/legal review, configure `analytics.ga4MeasurementId` and Google Search Console verification (keep all healthcare/PII fields out of event payloads and URLs; do not count outbound booking clicks as completed appointments).
- [ ] Confirm preferred canonical domain (`https://www.injectorcapri.com/` vs non-www) and SSL/redirect rules.
- [ ] Remove `<meta name="robots" content="noindex, nofollow" />` from `index.html`.
- [ ] Update `public/robots.txt` from `Disallow: /` to `Allow: /` with sitemap reference.
- [ ] Confirm `public/sitemap.xml` lists only live, published pages.
- [ ] Validate Open Graph (`public/images/social/og-share.jpg`) and JSON-LD structured data on live domain.
- [ ] Optionally evaluate static HTML prerendering and externalized font caching (`vite.config.ts`) to optimize LCP/bundle weight.
