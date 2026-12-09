# Capri Aesthetics — Homepage (Phase 2)

Refined, client-review-ready homepage for **Capri Wagenti, BSN, RN** (`https://www.injectorcapri.com/`). Built with React 19, TypeScript, Vite, Tailwind CSS 4, custom CSS design tokens, and a native WebGL water-refraction hero backed exclusively by authentic, non-AI photography.

## Commands

```bash
npm install        # install dependencies
npx tsc --noEmit   # TypeScript check
npm run dev        # local development server
npm run build      # production build -> dist/
npm run preview    # serve dist/ locally
```

## Deployment

- Build command: `npm run build`
- Publish directory: `dist`
- Configured in `netlify.toml` (Node 20 + security headers).
- **Staging safety:** `index.html` (`noindex, nofollow`) and `public/robots.txt` (`Disallow: /`) keep preview deployments out of search engine indexes until launch sign-off (see `docs/launch-checklist.md`).

## Project Structure

| Path | Purpose |
| --- | --- |
| `src/data/site.ts` | Centralized configuration (`SITE_CONFIG`): brand copy, full preserved bio & mission, contact details, pending clinic affiliation, booking URLs, section visibility (`showJournalPreview`, `showShopFavorites`), in-clinic & concierge services (with hidden `chemical-peels-concierge`), FAQs, and disabled analytics config |
| `src/lib/water-gl.ts` | Native WebGL water-refraction, ambient 3-frequency foreground waves, mirrored disco-ball spherical facet reflections, and domain-warped architectural caustics |
| `src/lib/booking.ts` | Booking URL resolution and `capri:inquiry` preselection event |
| `src/components/Header.tsx` | Fixed transparent/scrolled header, accessible Services dropdown (dynamic section visibility), and mobile navigation drawer |
| `src/components/Hero.tsx` | Responsive desktop/mobile authentic photographic hero, WebGL canvas host, info strip, and compact `SignatureStrip` |
| `src/components/Footer.tsx` | Authentic dark reflective water closing CTA + oversized architectural `CAPRI` wordmark footer |
| `src/components/ui.tsx` | Shared editorial primitives (`Logo`, `Eyebrow`, `Button`, `TextLink`, `Accordion`) |
| `src/sections/` | Consolidated Phase 2 sections: `MeetCapri`, `Pathways`, `Treatments`, `Credibility`, `Concierge`, `Booking`, `Locations`, `Editorial`, `Faq`, `Connect` |
| `src/index.css` | Design system CSS custom properties, typography, component styles, and responsive layouts (`320px–1920px`) |
| `public/images/` | 100% authentic, non-AI optimized WebP assets + `social/og-share.jpg` (1200×630) |

## Documentation

- `docs/asset-inventory.md` — full stock photography & portrait inventory, source URLs, photographers, licenses, modifications, and rejected/blocked candidates
- `docs/asset-requirements.md` — Phase 2 replacement status and remaining client asset approvals
- `docs/design-system.md` — palette tokens, typography scale, spacing, section sequence, and WebGL parameters
- `docs/seo-keyword-roadmap.md` — internal SEO keyword clusters for future dedicated treatment pages
- `docs/qa-report.md` — verified Phase 2 QA metrics, before/after height reductions, WebGL motion diffs, functional checks, and limitations
- `docs/launch-checklist.md` — required client approvals, legal reviews, and integrations before going live
