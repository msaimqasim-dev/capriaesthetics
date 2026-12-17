# Capri Aesthetics — Complete Asset Inventory

All imagery across the 18-page website is stored locally under `public/images/` (zero external hotlinks, zero AI-generated replacement photography, and zero duplicated stock images across sections). Only Capri Wagenti's authentic portrait, the approved homepage hero artwork (and its preload), and the Open Graph share card appear more than once.

The Meet Capri training gallery uses client-supplied scans in `public/images/Certificates/`. Each card loads a JPEG preview and opens an upright PDF in a new tab. The original PDFs are stored alongside the rotated copies.

## Licensing

- **Stock photography:** Sourced exclusively from [Pexels](https://www.pexels.com/) under the [Pexels License](https://www.pexels.com/license/) (free for commercial and non-commercial use; no attribution required; authentic photography, not AI-generated). Every selected photograph was visually inspected for subject accuracy, natural skin texture, absence of unrelated brand logos, and alignment with the Capri palette (`#F5F0E8`, `#DED3C5`, `#B3A18D`, `#555E49`, `#493B32`, `#171717`).
- **Homepage hero:** The approved champagne disco-ball and water-reflection artwork (`capri-hero-desktop.webp`, `capri-hero-mobile.webp`) is preserved unchanged.
- **Provider portrait:** Authentic portrait of Capri Wagenti, BSN, RN (`capri-wagenti-portrait.webp` / mobile crop), supplied by client and subject to final release confirmation.
- **Cleanup:** 60 obsolete, off-palette, repeated, or unused legacy image files were verified unreferenced and permanently removed.

## Original refinement pass summary

- **Preserved brand/client assets:** 5 (hero desktop/mobile, OG share, Capri portrait desktop/mobile)
- **Retained & curated existing stock assets:** 36
- **New visually vetted replacement stock assets:** 81

## New Replacement Assets (Image Refinement Pass)

| Local Path | Dimensions | Used In | Photographer | Source URL | License |
|---|---|---|---|---|---|
| `/images/locations/arizona-golden.jpg` | 1600x1067 | `src/pages/ConsultPages.tsx:275` | Ryan Leeper | https://www.pexels.com/photo/10846346/ | Pexels License |
| `/images/locations/arizona-superstition.jpg` | 1600x1067 | `src/pages/ServicePages.tsx:230` | Alex Moliski | https://www.pexels.com/photo/20522732/ | Pexels License |
| `/images/refined/bio-closing.jpg` | 1600x1060 | `src/pages/TreatmentPages.tsx:158` | Alina Rossoshanska | https://www.pexels.com/photo/20511156/ | Pexels License |
| `/images/refined/bio-hero.jpg` | 1600x1067 | `src/pages/TreatmentPages.tsx:123` | cottonbro studio | https://www.pexels.com/photo/7225797/ | Pexels License |
| `/images/refined/bio-intro.jpg` | 1600x1067 | `src/pages/TreatmentPages.tsx:132` | RDNE Stock project | https://www.pexels.com/photo/6724509/ | Pexels License |
| `/images/refined/booking-clinic.jpg` | 1600x1067 | `src/pages/BookingPage.tsx:88` | Deane Bayas | https://www.pexels.com/photo/10521232/ | Pexels License |
| `/images/refined/booking-closing.jpg` | 1600x1067 | `src/pages/BookingPage.tsx:378` | Dan Davison | https://www.pexels.com/photo/33622815/ | Pexels License |
| `/images/refined/booking-concierge.jpg` | 1600x2400 | `src/pages/BookingPage.tsx` | Alexander Mass | https://www.pexels.com/photo/28861516/ | Pexels License |
| `/images/refined/booking-events.jpg` | 1600x2400 | `src/pages/BookingPage.tsx` | Huy Nguyễn | https://www.pexels.com/photo/30311754/ | Pexels License |
| `/images/refined/booking-hero.jpg` | 1600x2406 | `src/pages/BookingPage.tsx:66` | Shan Chick | https://www.pexels.com/photo/12486420/ | Pexels License |
| `/images/refined/booking-virtual.jpg` | 1600x1067 | `src/pages/BookingPage.tsx:187` | Mikhail Nilov | https://www.pexels.com/photo/6893799/ | Pexels License |
| `/images/refined/card-biostimulators.jpg` | 1600x1067 | `src/components/service.tsx:264` | cottonbro studio | https://www.pexels.com/photo/7450290/ | Pexels License |
| `/images/refined/card-fillers.jpg` | 1600x2176 | `src/components/service.tsx:263` | Farhad Irani | https://www.pexels.com/photo/34775440/ | Pexels License |
| `/images/refined/card-laser.jpg` | 1600x1067 | `src/components/service.tsx:265` | Gustavo Fring | https://www.pexels.com/photo/3985354/ | Pexels License |
| `/images/refined/card-neurotoxins.jpg` | 1600x1068 | `src/components/service.tsx:262` | Shiny Diamond | https://www.pexels.com/photo/3762762/ | Pexels License |
| `/images/refined/card-skin.jpg` | 1600x1067 | `src/components/service.tsx:266` | kaboompics | https://www.pexels.com/photo/6633616/ | Pexels License |
| `/images/refined/concierge-closing.jpg` | 1600x1067 | `src/pages/ServicePages.tsx` | Marcus Aurelius | https://www.pexels.com/photo/9789454/ | Pexels License |
| `/images/refined/concierge-events.jpg` | 1600x1067 | `src/pages/ServicePages.tsx` | Chidi Young | https://www.pexels.com/photo/30575392/ | Pexels License |
| `/images/refined/concierge-hero.jpg` | 1600x1067 | `src/pages/ServicePages.tsx` | NUDE Nahum | https://www.pexels.com/photo/34542755/ | Pexels License |
| `/images/refined/concierge-lifestyle.jpg` | 1600x1067 | `src/pages/ServicePages.tsx` | MART PRODUCTION | https://www.pexels.com/photo/7088494/ | Pexels License |
| `/images/refined/connect-closing.jpg` | 1600x1067 | `src/pages/LetsConnectPage.tsx:260` | Zulfugar Karimov | https://www.pexels.com/photo/39510445/ | Pexels License |
| `/images/refined/edit-closing.jpg` | 1600x1067 | `src/pages/AestheticEditPage.tsx:499` | Betül Üstün | https://www.pexels.com/photo/41470392/ | Pexels License |
| `/images/refined/edit-featured.jpg` | 1600x1969 | `src/pages/AestheticEditPage.tsx:44` | Farhad Irani | https://www.pexels.com/photo/34775253/ | Pexels License |
| `/images/refined/edit-first-neuro.jpg` | 1600x1067 | `src/pages/AestheticEditPage.tsx:64` | kaboompics | https://www.pexels.com/photo/7321247/ | Pexels License |
| `/images/refined/edit-hair.jpg` | 1600x1067 | `src/pages/AestheticEditPage.tsx:172` | Kian Mousazadeh | https://www.pexels.com/photo/19192966/ | Pexels License |
| `/images/refined/edit-ig-man.jpg` | 1600x2400 | `src/pages/AestheticEditPage.tsx:475` | David Kwewum | https://www.pexels.com/photo/27739036/ | Pexels License |
| `/images/refined/edit-laser.jpg` | 1600x1067 | `src/pages/AestheticEditPage.tsx` | Khuram Naseem | https://www.pexels.com/photo/12556695/ | Pexels License |
| `/images/refined/edit-rx-otc.jpg` | 1600x1067 | `src/pages/AestheticEditPage.tsx:118` | Tara Winstead | https://www.pexels.com/photo/6693901/ | Pexels License |
| `/images/refined/events-hero.jpg` | 1600x1067 | `src/pages/ConsultPages.tsx:234` | Alexander Mass | https://www.pexels.com/photo/40742573/ | Pexels License |
| `/images/refined/events-inquiry.jpg` | 1600x1067 | `src/pages/ConsultPages.tsx:286` | RDNE Stock project | https://www.pexels.com/photo/8313431/ | Pexels License |
| `/images/refined/events-small.jpg` | 1600x1067 | `src/pages/ConsultPages.tsx:256` | Gustavo Fring | https://www.pexels.com/photo/4920505/ | Pexels License |
| `/images/refined/fillers-intro.jpg` | 1600x1969 | `src/pages/TreatmentPages.tsx:87` | Farhad Irani | https://www.pexels.com/photo/34775441/ | Pexels License |
| `/images/refined/footer-closing.jpg` | 1600x1067 | `src/components/Footer.tsx:40` | Donald TAS | https://www.pexels.com/photo/40534766/ | Pexels License |
| `/images/refined/hair-closing.jpg` | 1600x1067 | `src/pages/ConsultPages.tsx:150` | FOERDER ZONE | https://www.pexels.com/photo/18498375/ | Pexels License |
| `/images/refined/hair-concerns.jpg` | 1600x1067 | `src/pages/ConsultPages.tsx:102` | Beyzanur K. | https://www.pexels.com/photo/28994388/ | Pexels License |
| `/images/refined/hair-inclusive.jpg` | 1600x1067 | `src/pages/ConsultPages.tsx:127` | Ron Lach | https://www.pexels.com/photo/9255727/ | Pexels License |
| `/images/refined/hair-pathways.jpg` | 1600x1067 | `src/pages/ConsultPages.tsx:116` | cottonbro studio | https://www.pexels.com/photo/10204121/ | Pexels License |
| `/images/refined/home-booking-bg.jpg` | 1600x1067 | `src/sections/Booking.tsx` | Gustavo Fring | https://www.pexels.com/photo/7446680/ | Pexels License |
| `/images/refined/home-concierge-banner.jpg` | 1600x1068 | `src/sections/Concierge.tsx` | Danik Prihodko | https://www.pexels.com/photo/15983864/ | Pexels License |
| `/images/refined/shop-cat-beauty.jpg` | 1600x1067 | `src/pages/ShopFavoritesPage.tsx` | Karen Laårk Boshoff | https://www.pexels.com/photo/7446413/ | Pexels License |
| `/images/refined/home-pathway-events.jpg` | 1600x1067 | `src/sections/Pathways.tsx` | Alex O'Neal | https://www.pexels.com/photo/35349362/ | Pexels License |
| `/images/refined/home-care-lifestyle.jpg` | 1600x1067 | `src/sections/Concierge.tsx` | Ivan Babydov | https://www.pexels.com/photo/7789640/ | Pexels License |
| `/images/refined/home-pathway-clinic.jpg` | 1600x1067 | `src/sections/Pathways.tsx:34` | Ivan S | https://www.pexels.com/photo/5659055/ | Pexels License |
| `/images/refined/inclinic-closing.jpg` | 1600x1067 | `src/pages/ServicePages.tsx:165` | Deane Bayas | https://www.pexels.com/photo/10521230/ | Pexels License |
| `/images/refined/inclinic-hero.jpg` | 1600x2400 | `src/pages/ServicePages.tsx:93` | Anhelina Vasylyk | https://www.pexels.com/photo/34158998/ | Pexels License |
| `/images/refined/inclinic-location.jpg` | 1600x1067 | `src/pages/ServicePages.tsx:137` | cottonbro studio | https://www.pexels.com/photo/7233271/ | Pexels License |
| `/images/refined/laser-closing.jpg` | 1600x1067 | `src/pages/TreatmentPages.tsx:201` | Lespa | https://www.pexels.com/photo/5042602/ | Pexels License |
| `/images/refined/laser-hero.jpg` | 1600x1067 | `src/pages/TreatmentPages.tsx:165` | Gustavo Fring | https://www.pexels.com/photo/3985356/ | Pexels License |
| `/images/refined/meet-approach.jpg` | 1600x2399 | `src/pages/MeetCapriPage.tsx:182` | Farhad Irani | https://www.pexels.com/photo/34775443/ | Pexels License |
| `/images/refined/meet-closing.jpg` | 1600x1067 | `src/pages/MeetCapriPage.tsx:281` | Mario Spencer | https://www.pexels.com/photo/36646354/ | Pexels License |
| `/images/refined/meet-inclusive.jpg` | 1600x1067 | `src/pages/MeetCapriPage.tsx:254` | Mikhail Nilov | https://www.pexels.com/photo/7625465/ | Pexels License |
| `/images/refined/neuro-closing.jpg` | 1600x1067 | `src/pages/TreatmentPages.tsx:71` | cottonbro studio | https://www.pexels.com/photo/5700036/ | Pexels License |
| `/images/refined/neuro-hero.jpg` | 1600x2399 | `src/pages/TreatmentPages.tsx:34` | Los Muertos Crew | https://www.pexels.com/photo/8783402/ | Pexels License |
| `/images/refined/neuro-intro.jpg` | 1600x1067 | `src/pages/TreatmentPages.tsx:43` | Gustavo Fring | https://www.pexels.com/photo/3985304/ | Pexels License |
| `/images/refined/rx-approach.jpg` | 1600x1067 | `src/pages/ConsultPages.tsx:38` | kaboompics | https://www.pexels.com/photo/7321231/ | Pexels License |
| `/images/refined/rx-closing.jpg` | 1600x1199 | `src/pages/ConsultPages.tsx:80` | Egor Komarov | https://www.pexels.com/photo/13186049/ | Pexels License |
| `/images/refined/rx-concerns.jpg` | 1600x1067 | `src/pages/ConsultPages.tsx:23` | Diana Solianyk | https://www.pexels.com/photo/33738484/ | Pexels License |
| `/images/refined/services-approach.jpg` | 1600x1067 | `src/pages/ServicePages.tsx:66` | Tiger Lily | https://www.pexels.com/photo/8259844/ | Pexels License |
| `/images/refined/services-closing.jpg` | 1600x1067 | `src/pages/ServicePages.tsx:78` | KATRIN BOLOVTSOVA | https://www.pexels.com/photo/4049992/ | Pexels License |
| `/images/refined/services-concierge.jpg` | 1600x2400 | `src/pages/ServicePages.tsx` | Antoni Shkraba | https://www.pexels.com/photo/7507045/ | Pexels License |
| `/images/refined/services-events.jpg` | 1600x2397 | `src/pages/ServicePages.tsx` | isingizwe Manzi | https://www.pexels.com/photo/35532880/ | Pexels License |
| `/images/refined/services-exp-clinic.jpg` | 1600x1067 | `src/pages/ServicePages.tsx:30` | Ivan S | https://www.pexels.com/photo/5659049/ | Pexels License |
| `/images/refined/services-exp-concierge.jpg` | 1600x1068 | `src/pages/ServicePages.tsx` | THE VALDEZ | https://www.pexels.com/photo/37339789/ | Pexels License |
| `/images/refined/services-hero.jpg` | 1600x1067 | `src/pages/ServicePages.tsx:15` | cottonbro studio | https://www.pexels.com/photo/5700035/ | Pexels License |
| `/images/refined/services-inclinic.jpg` | 1600x1067 | `src/pages/ServicePages.tsx:53` | Ivan S | https://www.pexels.com/photo/5659018/ | Pexels License |
| `/images/refined/services-skincare.jpg` | 1600x1067 | `src/pages/ServicePages.tsx:55` | Andrzej Gdula | https://www.pexels.com/photo/11485121/ | Pexels License |
| `/images/refined/services-virtual.jpg` | 1600x1067 | `src/pages/ServicePages.tsx` | Ketut Subiyanto | https://www.pexels.com/photo/4474047/ | Pexels License |
| `/images/refined/shop-cat-daily.jpg` | 1600x1067 | `src/pages/ShopFavoritesPage.tsx:24` | Tara Winstead | https://www.pexels.com/photo/6693950/ | Pexels License |
| `/images/refined/shop-cat-hair.jpg` | 1600x2071 | `src/pages/ShopFavoritesPage.tsx:48` | cottonbro studio | https://www.pexels.com/photo/7428100/ | Pexels License |
| `/images/refined/shop-cat-pro.jpg` | 1600x1067 | `src/pages/ShopFavoritesPage.tsx:16` | Andrzej Gdula | https://www.pexels.com/photo/12037266/ | Pexels License |
| `/images/refined/shop-cat-spf.jpg` | 1600x2844 | `src/pages/ShopFavoritesPage.tsx` | Pexels | https://www.pexels.com/de-de/foto/flasche-sahne-werbung-minimalistisch-16378487/ | Pexels License |
| `/images/refined/shop-closing.jpg` | 1600x1067 | `src/pages/ShopFavoritesPage.tsx:464` | Andrzej Gdula | https://www.pexels.com/photo/12572315/ | Pexels License |
| `/images/refined/shop-featured.jpg` | 1600x1067 | `src/pages/ShopFavoritesPage.tsx:221` | Tara Winstead | https://www.pexels.com/photo/6693954/ | Pexels License |
| `/images/refined/shop-personal.jpg` | 1600x2271 | `src/pages/ShopFavoritesPage.tsx:413` | Vie Studio | https://www.pexels.com/photo/7005933/ | Pexels License |
| `/images/refined/shop-prod-pro.jpg` | 1600x2400 | `src/pages/ShopFavoritesPage.tsx:99` | amelie chen | https://www.pexels.com/photo/12352170/ | Pexels License |
| `/images/refined/shop-prod-rx.jpg` | 1600x2400 | `src/pages/ShopFavoritesPage.tsx:127` | Vie Studio | https://www.pexels.com/photo/4857813/ | Pexels License |
| `/images/refined/shop-prod-wellness.jpg` | 1600x2399 | `src/pages/ShopFavoritesPage.tsx:155` | Mikhail Nilov | https://www.pexels.com/photo/7815019/ | Pexels License |
| `/images/refined/skin-closing.jpg` | 1600x1067 | `src/pages/TreatmentPages.tsx:244` | RDNE Stock project | https://www.pexels.com/photo/6724487/ | Pexels License |
| `/images/refined/skin-hero.jpg` | 1600x2400 | `src/pages/TreatmentPages.tsx:208` | Alexander Mass | https://www.pexels.com/photo/29648627/ | Pexels License |
| `/images/refined/virtual-closing.jpg` | 1600x1067 | `src/pages/ConsultPages.tsx:218` | Yan Krukau | https://www.pexels.com/photo/4458423/ | Pexels License |
| `/images/refined/virtual-convenience.jpg` | 1600x1067 | `src/pages/ConsultPages.tsx:197` | KATRIN BOLOVTSOVA | https://www.pexels.com/photo/4672731/ | Pexels License |
| `/images/refined/virtual-hero.jpg` | 1600x2400 | `src/pages/ConsultPages.tsx:165` | Mizuno K | https://www.pexels.com/photo/12911741/ | Pexels License |
| `/images/treatments/treatment-laser.jpg` | 1600x1067 | `src/data/site.ts:261` | sum sum | https://www.pexels.com/photo/37676578/ | Pexels License |
| `/images/treatments/treatment-neurotoxins.jpg` | 1600x2400 | `src/data/site.ts:176` | Alexander Mass | https://www.pexels.com/photo/29648624/ | Pexels License |

## Retained Brand, Client & Stock Assets

| Local Path | Dimensions | Origin | Used In | Photographer / Source | Reference URL | License |
|---|---|---|---|---|---|---|
| `/images/concierge/care-lifestyle.jpg` | 1800x1200 | Retained Original Stock | `src/pages/TreatmentPages.tsx:174` | Original project repository asset (Pexels) | https://www.pexels.com/license/ | Pexels License (commercial use) |
| `/images/concierge/private-events.webp` | 1200x750 | Retained Original Stock | `src/sections/Concierge.tsx:114` | Yan Krukau | https://www.pexels.com/photo/5793921/ | Pexels License (commercial use) |
| `/images/editorial/shop-favorites.webp` | 1000x750 | Retained Original Stock | `src/data/site.ts:392` | Original project repository asset (Pexels) | https://www.pexels.com/license/ | Pexels License (commercial use) |
| `/images/hero/capri-hero-desktop.webp` | 1672x941 | Approved Hero Artwork (unchanged) | `src/components/Hero.tsx:12, index.html:17` | Composite built from client-approved Pexels photos (8484838, 20002405, 27798193, 31726249) | https://www.pexels.com/license/ | Client-approved; preserved unchanged |
| `/images/hero/capri-hero-mobile.webp` | 1151x1367 | Approved Hero Artwork (unchanged) | `src/components/Hero.tsx:20, index.html:18` | Composite built from client-approved Pexels photos (8484838, 20002405, 27798193, 31726249) | https://www.pexels.com/license/ | Client-approved; preserved unchanged |
| `/images/journal/aesthetic-edit.webp` | 1000x750 | Retained Original Stock | `src/data/site.ts:375` | Original project repository asset (Pexels) | https://www.pexels.com/license/ | Pexels License (commercial use) |
| `/images/locations/arizona-desert.webp` | 1800x960 | Retained Original Stock | `src/sections/Locations.tsx:12` | Original project repository asset (Pexels) | https://www.pexels.com/license/ | Pexels License (commercial use) |
| `/images/phase1/clinical-gloves.jpg` | 1400x933 | Phase 1 Pexels | `src/pages/ServicePages.tsx:100` | Denys Mikhalevych | https://www.pexels.com/photo/12115045/ | Pexels License (commercial use) |
| `/images/phase1/editorial-natural-skin.jpg` | 1200x1800 | Phase 1 Pexels | `src/pages/MeetCapriPage.tsx:163` | Angela Roma | https://www.pexels.com/photo/7479953/ | Pexels License (commercial use) |
| `/images/phase1/inclusive-skin.jpg` | 1400x933 | Phase 1 Pexels | `src/pages/TreatmentPages.tsx:116` | Angela Roma | https://www.pexels.com/photo/7479649/ | Pexels License (commercial use) |
| `/images/phase1/skincare-dark.jpg` | 1400x933 | Phase 1 Pexels | `src/pages/ShopFavoritesPage.tsx:181` | Ron Lach | https://www.pexels.com/photo/9146376/ | Pexels License (commercial use) |
| `/images/phase2/events-party.jpg` | 1400x2100 | Phase 2 Pexels | `src/pages/ConsultPages.tsx:245` | Alexander Mass | https://www.pexels.com/photo/34327737/ | Pexels License (commercial use) |
| `/images/phase2/facial-serum.jpg` | 1400x933 | Phase 2 Pexels | `src/pages/TreatmentPages.tsx:217` | Fall Fall | https://www.pexels.com/photo/19242406/ | Pexels License (commercial use) |
| `/images/phase2/hair-natural.jpg` | 1400x2100 | Phase 2 Pexels | `src/pages/ConsultPages.tsx:95` | Antonius Ferret | https://www.pexels.com/photo/5253960/ | Pexels License (commercial use) |
| `/images/phase2/mature-elegant.jpg` | 1400x2100 | Phase 2 Pexels | `src/pages/AestheticEditPage.tsx:464` | Bianca Correia | https://www.pexels.com/photo/36827904/ | Pexels License (commercial use) |
| `/images/phase2/profile-elegant.jpg` | 1400x1897 | Phase 2 Pexels | `src/pages/TreatmentPages.tsx:78` | Alexander Krivitskiy | https://www.pexels.com/photo/16292410/ | Pexels License (commercial use) |
| `/images/phase2/skincare-dark2.jpg` | 1400x2100 | Phase 2 Pexels | `src/pages/ShopFavoritesPage.tsx:40` | Viktoriia Kondratiuk | https://www.pexels.com/photo/18708750/ | Pexels License (commercial use) |
| `/images/phase2/skincare-stone2.jpg` | 1400x2100 | Phase 2 Pexels | `src/pages/ConsultPages.tsx:15` | Nati | https://www.pexels.com/photo/40557470/ | Pexels License (commercial use) |
| `/images/phase3/connect-social.jpg` | 1400x2100 | Phase 3 Pexels | `src/pages/LetsConnectPage.tsx:239` | kaboompics | https://www.pexels.com/photo/7588359/ | Pexels License (commercial use) |
| `/images/phase3/edit-art-10.jpg` | 1400x1580 | Phase 3 Pexels | `src/pages/AestheticEditPage.tsx:226` | Alexander Krivitskiy | https://www.pexels.com/photo/14933926/ | Pexels License (commercial use) |
| `/images/phase3/edit-art-2.jpg` | 1400x2100 | Phase 3 Pexels | `src/pages/AestheticEditPage.tsx:82` | Huy Nguyễn | https://www.pexels.com/photo/36665717/ | Pexels License (commercial use) |
| `/images/phase3/edit-art-3.jpg` | 1400x933 | Phase 3 Pexels | `src/pages/AestheticEditPage.tsx:100` | kaboompics | https://www.pexels.com/photo/7321710/ | Pexels License (commercial use) |
| `/images/phase3/edit-art-5.jpg` | 1400x2100 | Phase 3 Pexels | `src/pages/AestheticEditPage.tsx:136` | Vie Studio | https://www.pexels.com/photo/7006152/ | Pexels License (commercial use) |
| `/images/phase3/edit-art-6.jpg` | 1400x933 | Phase 3 Pexels | `src/pages/AestheticEditPage.tsx:266` | Mikhail Nilov | https://www.pexels.com/photo/7622742/ | Pexels License (commercial use) |
| `/images/phase3/edit-art-7.jpg` | 1400x2100 | Phase 3 Pexels | `src/pages/ServicePages.tsx:56` | Ron Lach | https://www.pexels.com/photo/9166025/ | Pexels License (commercial use) |
| `/images/phase3/edit-art-8.jpg` | 1400x2100 | Phase 3 Pexels | `src/pages/MeetCapriPage.tsx:43` | Alexander Mass | https://www.pexels.com/photo/29648642/ | Pexels License (commercial use) |
| `/images/phase3/edit-art-9.jpg` | 1400x2099 | Phase 3 Pexels | `src/pages/AestheticEditPage.tsx:208` | cottonbro studio | https://www.pexels.com/photo/10209456/ | Pexels License (commercial use) |
| `/images/phase3/edit-hero.jpg` | 1400x1750 | Phase 3 Pexels | `src/pages/AestheticEditPage.tsx:154` | Itamar Osorio | https://www.pexels.com/photo/33680032/ | Pexels License (commercial use) |
| `/images/phase3/edit-ig-2.jpg` | 1400x934 | Phase 3 Pexels | `src/pages/AestheticEditPage.tsx:453` | Shiny Diamond | https://www.pexels.com/photo/3373721/ | Pexels License (commercial use) |
| `/images/phase3/shop-cat-hair.jpg` | 1400x1000 | Phase 3 Pexels | `src/pages/ShopFavoritesPage.tsx:141` | cottonbro studio | https://www.pexels.com/photo/7428097/ | Pexels License (commercial use) |
| `/images/phase3/shop-prod-1.jpg` | 1400x2099 | Phase 3 Pexels | `src/pages/ShopFavoritesPage.tsx:85` | Cup of Couple | https://www.pexels.com/photo/8049841/ | Pexels License (commercial use) |
| `/images/phase3/shop-prod-3.jpg` | 1600x2400 | Pexels | `src/pages/ShopFavoritesPage.tsx` | Atousa Enayati | https://www.pexels.com/photo/32110926/ | Pexels License (commercial use) |
| `/images/provider/capri-wagenti-portrait-mobile.webp` | 640x793 | Client-Supplied Portrait (mobile) | `src/data/site.ts:40` | Capri Wagenti, BSN, RN | https://www.instagram.com/p/DfYXnJHhoGE/ | Client-owned / subject to client release |
| `/images/provider/capri-wagenti-portrait.webp` | 960x1190 | Client-Supplied Portrait | `src/pages/MeetCapriPage.tsx:24, src/pages/LetsConnectPage.tsx:56, src/data/site.ts:39, index.html:74` | Capri Wagenti, BSN, RN | https://www.instagram.com/p/DfYXnJHhoGE/ | Client-owned / subject to client release |
| `/images/social/og-share.jpg` | 1200x630 | Approved Open Graph Card | `index.html:28, index.html:43, index.html:64` | Derived from approved homepage hero artwork | https://www.pexels.com/license/ | Client-approved |
| `/images/treatments/treatment-biostimulators.webp` | 900x720 | Retained Original Stock | `src/data/site.ts:232` | Original project repository asset (Pexels) | https://www.pexels.com/license/ | Pexels License (commercial use) |
| `/images/treatments/treatment-fillers.webp` | 900x720 | Retained Original Stock | `src/data/site.ts:205` | Original project repository asset (Pexels) | https://www.pexels.com/license/ | Pexels License (commercial use) |
| `/images/treatments/treatment-skin-health.webp` | 900x720 | Retained Original Stock | `src/data/site.ts:290` | Original project repository asset (Pexels) | https://www.pexels.com/license/ | Pexels License (commercial use) |

## Removed Legacy / Unused Assets (60 files)

- `/images/concierge/concierge-banner.webp`
- `/images/editorial/aesthetics-delivered.webp`
- `/images/editorial/appointments-room.jpg`
- `/images/editorial/booking-water.webp`
- `/images/editorial/clinic-experience.webp`
- `/images/editorial/closing-water.webp`
- `/images/editorial/final-cta-portrait.webp`
- `/images/editorial/mens-aesthetics-portrait.webp`
- `/images/phase1/clinical-consult.jpg`
- `/images/phase1/clinical-facial.jpg`
- `/images/phase1/clinical-procedure.jpg`
- `/images/phase1/editorial-minimal.jpg`
- `/images/phase1/editorial-natural.jpg`
- `/images/phase1/editorial-profile.jpg`
- `/images/phase1/inclusive-two.jpg`
- `/images/phase1/skincare-stone.jpg`
- `/images/phase2/clinic-bed.jpg`
- `/images/phase2/events-bridal.jpg`
- `/images/phase2/events-laughing.jpg`
- `/images/phase2/inject-clinic.jpg`
- `/images/phase2/laser-clinic.jpg`
- `/images/phase2/laser-facial.jpg`
- `/images/phase2/laser-probe.jpg`
- `/images/phase2/laser-tech.jpg`
- `/images/phase2/mature-serene.jpg`
- `/images/phase2/neuro-close.jpg`
- `/images/phase2/neuro-forehead.jpg`
- `/images/phase2/neuro-spa.jpg`
- `/images/phase2/profile-soft.jpg`
- `/images/phase2/serum-close.jpg`
- `/images/phase2/skincare-apply.jpg`
- `/images/phase2/skincare-olive.jpg`
- `/images/phase2/virtual-call.jpg`
- `/images/phase2/virtual-laptop.jpg`
- `/images/phase2/virtual-sofa.jpg`
- `/images/phase3/booking-clinic.jpg`
- `/images/phase3/booking-closing.jpg`
- `/images/phase3/booking-concierge.jpg`
- `/images/phase3/booking-events.jpg`
- `/images/phase3/booking-hero.jpg`
- `/images/phase3/booking-virtual.jpg`
- `/images/phase3/connect-closing.jpg`
- `/images/phase3/edit-art-1.jpg`
- `/images/phase3/edit-art-4.jpg`
- `/images/phase3/edit-featured.jpg`
- `/images/phase3/edit-ig-1.jpg`
- `/images/phase3/edit-ig-3.jpg`
- `/images/phase3/shop-cat-pro.jpg`
- `/images/phase3/shop-cat-rx.jpg`
- `/images/phase3/shop-cat-spf.jpg`
- `/images/phase3/shop-cat-wellness.jpg`
- `/images/phase3/shop-featured.jpg`
- `/images/phase3/shop-hero.jpg`
- `/images/phase3/shop-personal.jpg`
- `/images/phase3/shop-prod-2.jpg`
- `/images/phase3/shop-prod-4.jpg`
- `/images/phase3/shop-prod-5.jpg`
- `/images/phase3/shop-prod-6.jpg`
- `/images/treatments/treatment-laser.webp`
- `/images/treatments/treatment-neurotoxins.webp`
