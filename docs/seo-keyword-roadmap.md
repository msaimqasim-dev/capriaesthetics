# Capri Aesthetics — Internal SEO Keyword Roadmap

> **Internal reference only.** Do not paste these lists into hidden HTML, `meta keywords`, or keyword-stuffed public copy. Reserve treatment-specific clusters for future dedicated Phase 3+ pages. Do not make unsubstantiated superiority claims ("best", "number-one", "highest-rated") or claim branded/off-label treatments without clinical confirmation and review.

## 1. Homepage Metadata (Active in `index.html`)
- **Title:** `Aesthetic Nurse Injector Scottsdale & Phoenix | Capri`
- **Meta Description:** `Meet Capri Wagenti, BSN, RN, an aesthetic nurse injector serving Scottsdale and Phoenix. Explore personalized aesthetics and concierge care.`
- **Canonical:** `https://www.injectorcapri.com/` *(confirm preferred hostname before production)*
- **Staging Robots:** `noindex, nofollow` *(remove only after final launch approval)*
- **Structured Data (JSON-LD):** `WebSite`, `WebPage`, `Person` (`Capri Wagenti`, `BSN, RN`). Does **not** use `Physician` schema or unconfirmed `MedicalClinic` / `LocalBusiness` location markup.

## 2. Primary Homepage Keyword Cluster (Brand & Broad Local Intent)
- Aesthetic nurse injector Scottsdale / Phoenix
- Nurse injector Scottsdale / Phoenix
- Scottsdale / Phoenix aesthetic nurse
- Registered nurse injector Arizona
- Luxury aesthetics Scottsdale / Phoenix
- Cosmetic injectables Scottsdale / Phoenix
- Medical aesthetics Scottsdale / Phoenix
- Aesthetic medicine Arizona
- Personalized aesthetic treatments
- Non-surgical cosmetic treatments
- Advanced aesthetic treatments
- Facial rejuvenation Scottsdale / Phoenix
- Anti-aging treatments Scottsdale / Phoenix

## 3. High-Intent Search Variations (Intent Reference Only)
- Best injector Phoenix / Scottsdale
- Best aesthetic injector Arizona
- Best nurse injector Scottsdale / Phoenix
- Best cosmetic injector Arizona
- Aesthetic nurse injector near me / Cosmetic injector near me / Nurse injector near me
- Med spa near me / Medical spa near me
- Best med spa Scottsdale / Phoenix / Best medical spa Arizona
- Luxury med spa Scottsdale / Phoenix
- Aesthetic consultation near me

## 4. Future Page Cluster — Neurotoxins & Wrinkle Relaxation (`/treatments/neurotoxins`)
*(Confirm product brands, indications, and off-label review before publishing.)*
- Botox Scottsdale / Phoenix / near me / specialist / consultation / injector near me
- Best Botox Scottsdale / Phoenix / Best Botox injector Arizona *(intent reference only)*
- Xeomin Scottsdale / Phoenix / near me
- Dysport Scottsdale / Phoenix
- Daxxify Scottsdale / Phoenix
- Jeuveau Scottsdale / Phoenix
- Neurotoxin injections Arizona
- Wrinkle relaxer Scottsdale / Phoenix / Wrinkle reduction treatments / Preventative wrinkle treatments
- Preventative Botox / Baby Botox / Natural-looking Botox / Customized neurotoxin treatment
- Full-face Botox / Full-face neurotoxin treatment
- Forehead Botox / Forehead wrinkle treatment / Crow's feet Botox / Frown line treatment / Glabella Botox / Eleven lines treatment / Bunny lines Botox
- Masseter Botox / Jaw slimming Botox / TMJ Botox / Facial slimming injections
- Lip flip Scottsdale / Phoenix / Gummy smile Botox / Chin Botox / DAO Botox / Lower-face Botox
- Neck Botox / Platysmal band treatment / Nefertiti lift
- Hyperhidrosis treatment / Excessive sweating treatment / Underarm Botox
- Botox for men Scottsdale / Phoenix / Brotox Scottsdale / Phoenix

## 5. Future Page Cluster — Dermal Fillers & Facial Balancing (`/treatments/dermal-fillers-facial-balancing`)
*(Confirm product brands and availability before publishing.)*
- Dermal fillers near me / Scottsdale / Phoenix / Natural-looking dermal fillers / Hyaluronic acid fillers
- Best filler injector Scottsdale / Phoenix *(intent reference only)*
- Lip filler near me / Scottsdale / Phoenix / Natural lip filler Scottsdale / Phoenix / Lip augmentation Arizona / Lip enhancement Scottsdale / Phoenix / Lip injections Scottsdale / Phoenix / Subtle lip enhancement / Natural-looking lip injections / Lip hydration filler
- Cheek filler Scottsdale / Phoenix / Midface filler / Midface rejuvenation
- Chin filler Scottsdale / Phoenix / Chin augmentation
- Jawline filler Scottsdale / Phoenix / Jawline contouring
- Temple filler Scottsdale / Phoenix
- Under-eye filler / Tear trough filler
- Smile line filler / Nasolabial fold filler / Marionette line filler
- Facial volume restoration / Facial contouring Scottsdale / Phoenix
- Full-face balancing / Facial balancing Scottsdale / Phoenix / Facial harmonization / Profile balancing / Facial symmetry treatments / Non-surgical facial rejuvenation
- Restylane filler / Restylane Kysse / Restylane Contour / Juvéderm filler / RHA filler / Evolysse filler

## 6. Crawlability Note (React SPA)
- `vite-plugin-singlefile` bundles the React client application into `dist/index.html`, accompanied by semantic `<noscript>` summary content and complete JSON-LD structured data in `<head>`.
- Before scaling to multi-page organic SEO in Phase 3, evaluate lightweight static prerendering (e.g. build-time `renderToStaticMarkup` or prerender step) so all body copy is present directly in the initial HTML payload without requiring JS execution.
