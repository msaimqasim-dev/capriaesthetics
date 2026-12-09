# Capri Aesthetics — Design System (Phase 2)

All tokens are defined as CSS custom properties in `src/index.css`.

## Color Palette

### Client-Approved Primary Palette
- **Ivory** (`--color-ivory`): `#F5F0E8` — primary light background
- **Champagne** (`--color-champagne`): `#DED3C5` — secondary warm background, dark-surface accents & primary dark CTAs
- **Taupe** (`--color-taupe`): `#B3A18D` — form borders, offset portrait frames, subtle rules
- **Olive** (`--color-olive`): `#555E49` — primary brand accent & light-surface CTAs
- **Espresso** (`--color-espresso`): `#493B32` — warm dark body & structural accents
- **Black** (`--color-black`): `#171717` — primary ink & footer background

### Supporting & Accessible Ink Shades
- **Deep Olive** (`--color-olive-dark`): `#343B2D` — dark credibility band, concierge overlay panel, contact left panel
- **Dark Espresso** (`--color-espresso-dark`): `#2C251F` — scrolled header, dropdown, booking panel, location panel
- **Soft Cream** (`--color-cream`): `#FAF7F2` — form field surfaces
- **Olive Ink** (`--color-olive-ink`): `#3E4735` — high-contrast olive for small text, eyebrows, and text links on ivory/champagne (WCAG AA)
- **Muted Ink** (`--color-text-muted`): `#5A5046` — supporting notes on ivory (WCAG AA)
- **Strong Muted Ink** (`--color-text-muted-strong`): `#443A31` — supporting copy on champagne (WCAG AA)

## Typography
Self-hosted via `@fontsource/cormorant-garamond` and `@fontsource/outfit`:
- **Display (`--font-display`)**: `Cormorant Garamond` (400, 500, 600, 400 italic, 500 italic)
  - Hero H1: `clamp(64px, 6.2vw, 112px)` (desktop deliberate two-line lockup; `clamp(46px, 13.5vw, 66px)` mobile)
  - `.display--xl`: `clamp(46px, 5.4vw, 80px)`
  - `.display--lg`: `clamp(38px, 4.1vw, 58px)`
  - `.display--md`: `clamp(28px, 2.55vw, 38px)`
  - `.display--sm`: `clamp(23px, 1.9vw, 29px)`
- **Body & UI (`--font-body`)**: `Outfit` (300, 400, 500, 600)
  - Body text: `16.5px` desktop (`line-height: 1.68`), `15.5px` mobile
  - Eyebrow labels: `11px` uppercase, `letter-spacing: 0.22em`, leading `28px` hairline rule (used selectively)
  - Button & nav labels: `11px–12px` uppercase, `letter-spacing: 0.15em`

## Layout, Spacing & Rhythm
- `--container-max`: `1380px`
- `--page-padding`: `clamp(20px, 4.4vw, 80px)`
- `--section-spacing`: `clamp(56px, 7vw, 108px)` (`clamp(48px, 12vw, 68px)` mobile)
- `--header-h`: `82px` desktop (`66px` mobile)
- `--radius`: `0px` (sharp editorial rectangular photography, buttons, and form controls)
- `--ease-premium`: `cubic-bezier(0.22, 1, 0.36, 1)`

### Phase 2 Section Sequence (13 Cohesive Sections)
1. Floating Header (`Header.tsx`)
2. Signature Cinematic Hero + compact brand strip (`Hero.tsx` + `water-gl.ts`)
3. Meet Capri & Brand Philosophy — ivory (`MeetCapri.tsx`)
4. Two Patient Pathways — champagne, un-boxed 5:4 panels (`Pathways.tsx`)
5. Treatment Collection — ivory, 12-column asymmetric gallery: 5-col featured + 7-col 2×2 (`Treatments.tsx`)
6. Artistry Meets Science — compact deep olive credibility band (`Credibility.tsx`)
7. Concierge Experiences & Private Events — banner + compact champagne service index + horizontal private events feature (`Concierge.tsx`)
8. Signature Booking Experience — 40/60 dark reflective panel & four horizontal rows (`Booking.tsx`)
9. Arizona Service Areas — compact authentic desert band (`Locations.tsx`)
10. Beyond the Appointment — ivory, configurable 2-panel journal & shop preview (`Editorial.tsx`)
11. Frequently Asked Questions — champagne split consultation guide (`Faq.tsx`)
12. Let's Connect & Integrated Instagram — 40/60 deep olive & ivory split (`Connect.tsx`)
13. Signature Closing & Oversized `CAPRI` Wordmark Footer (`Footer.tsx`)

## Motion & WebGL Specifications (`src/lib/water-gl.ts`)
- `MAX_RIPPLES`: `16` desktop (`8` coarse-pointer / low-uniform devices)
- `RIPPLE_INTERVAL_MS`: `50ms`, `RIPPLE_LIFETIME_SEC`: `3.2s`, `RIPPLE_SPEED_PX`: `185 px/s`
- Interactive displacement scale: `17.5px` desktop (`12.5px` low-tier) with soft asymptotic clamp at `26px`
- Interactive wave-crest champagne specular coefficient: `0.098`
- Ambient foreground water: 3 overlapping non-periodic wave frequencies (`3.1 / 1.65 / 0.95` horizontal, `1.5 / 1.2 / 0.55` vertical), shimmer coefficient `0.068`, calibrated in image-space UV to exact waterline (`0.6648` desktop, `0.6298` mobile)
- Mirrored sphere reflections: spherical-coordinate traveling facet highlights (`0.135`, no flat photo rotation) + organic domain-warped architectural caustics (`0.048`)
- Strictly valid GLSL `smoothstep(lower, upper, x)` with `lower < upper` everywhere
- Full `IntersectionObserver` offscreen pause, `visibilitychange` pause, `webglcontextlost` fallback, DPR cap `1.5`, and `prefers-reduced-motion` static fallback.
