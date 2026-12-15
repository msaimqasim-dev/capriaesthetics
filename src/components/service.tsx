import type { ReactNode } from "react";
import { Accordion, Button, Eyebrow, TextLink } from "./ui";
import { handleNavClick, ROUTES } from "../lib/router";

/* Phase 2 — distinct heroes + shared service/treatment building blocks */

export type Crumb = { label: string; href?: string };
export function Breadcrumbs({ items, tone = "dark" }: { items: Crumb[]; tone?: "dark" | "light" }) {
  return (
    <nav className={`crumbs crumbs--${tone}`} aria-label="Breadcrumb">
      <ol>
        {items.map((c, i) => (
          <li key={c.label}>
            {c.href && i < items.length - 1 ? (
              <a href={c.href} onClick={(e) => handleNavClick(e, c.href!)}>{c.label}</a>
            ) : (
              <span aria-current="page">{c.label}</span>
            )}
            {i < items.length - 1 && <span className="crumbs__sep" aria-hidden="true">/</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

type HeroProps = {
  eyebrow: string; title: ReactNode; description: string;
  image: string; imageAlt: string; imagePosition?: string; ctaLabel: string; ctaHref?: string;
  crumbs?: Crumb[]; note?: string; secondary?: { label: string; href: string };
};

/** Full-width cinematic photographic hero, espresso panel overlapping left. */
export function FullHero(p: HeroProps) {
  return (
    <section className="full-hero" aria-labelledby="page-title">
      <img className="full-hero__img" src={p.image} alt={p.imageAlt} width={1800} height={1100} decoding="async" style={p.imagePosition ? { objectPosition: p.imagePosition } : undefined} />
      <div className="full-hero__shade" aria-hidden="true" />
      <div className="container full-hero__inner">
        <div className="full-hero__panel" data-reveal>
          {p.crumbs && <Breadcrumbs items={p.crumbs} tone="light" />}
          <Eyebrow tone="champagne">{p.eyebrow}</Eyebrow>
          <h1 id="page-title" className="display display--xl">{p.title}</h1>
          <p className="full-hero__desc">{p.description}</p>
          <div className="hero-actions">
            <Button href={p.ctaHref ?? ROUTES.booking} variant="dark">{p.ctaLabel}</Button>
            {p.secondary && <TextLink href={p.secondary.href} tone="ivory">{p.secondary.label}</TextLink>}
          </div>
          {p.note && <p className="hero-note hero-note--light">{p.note}</p>}
        </div>
      </div>
    </section>
  );
}

/** Ivory editorial hero: oversized type, offset portrait on champagne block. */
export function IvoryHero(p: HeroProps & { meta?: string[] }) {
  return (
    <section className="ivory-hero" aria-labelledby="page-title">
      <div className="container ivory-hero__grid">
        <div className="ivory-hero__copy" data-reveal>
          {p.crumbs && <Breadcrumbs items={p.crumbs} />}
          <Eyebrow>{p.eyebrow}</Eyebrow>
          <h1 id="page-title" className="display display--xl ivory-hero__title">{p.title}</h1>
          <p className="ivory-hero__desc">{p.description}</p>
          <div className="hero-actions">
            <Button href={p.ctaHref ?? ROUTES.booking} variant="light">{p.ctaLabel}</Button>
            {p.secondary && <TextLink href={p.secondary.href}>{p.secondary.label}</TextLink>}
          </div>
          {p.meta && (
            <ul className="ivory-hero__meta">{p.meta.map((m) => <li key={m}>{m}</li>)}</ul>
          )}
          {p.note && <p className="hero-note">{p.note}</p>}
        </div>
        <figure className="ivory-hero__figure" data-reveal>
          <div className="ivory-hero__frame"><img src={p.image} alt={p.imageAlt} width={1100} height={1400} decoding="async" style={p.imagePosition ? { objectPosition: p.imagePosition } : undefined} /></div>
        </figure>
      </div>
    </section>
  );
}

/** Asymmetric fashion hero: title across top, image right, copy anchored low-left. */
export function AsymHero(p: HeroProps) {
  return (
    <section className="asym-hero" aria-labelledby="page-title">
      <div className="container">
        {p.crumbs && <Breadcrumbs items={p.crumbs} />}
        <div data-reveal>
          <Eyebrow>{p.eyebrow}</Eyebrow>
          <h1 id="page-title" className="display asym-hero__title">{p.title}</h1>
        </div>
        <div className="asym-hero__grid">
          <div className="asym-hero__copy" data-reveal>
            <p>{p.description}</p>
            <div className="hero-actions">
              <Button href={p.ctaHref ?? ROUTES.booking} variant="light">{p.ctaLabel}</Button>
              {p.secondary && <TextLink href={p.secondary.href}>{p.secondary.label}</TextLink>}
            </div>
            {p.note && <p className="hero-note">{p.note}</p>}
          </div>
          <figure className="asym-hero__figure" data-reveal>
            <img src={p.image} alt={p.imageAlt} width={1400} height={1000} decoding="async" style={p.imagePosition ? { objectPosition: p.imagePosition } : undefined} />
          </figure>
        </div>
      </div>
    </section>
  );
}

/** Dark olive split hero (image right) with breadcrumbs — reuses Phase 1 language. */
export function DarkHero(p: HeroProps) {
  return (
    <section className="inner-hero" aria-labelledby="page-title">
      <div className="inner-hero__copy">
        <div className="inner-hero__copy-inner" data-reveal>
          {p.crumbs && <Breadcrumbs items={p.crumbs} tone="light" />}
          <Eyebrow tone="champagne">{p.eyebrow}</Eyebrow>
          <h1 id="page-title" className="display display--xl inner-hero__title">{p.title}</h1>
          <p className="inner-hero__desc inner-hero__desc--lead">{p.description}</p>
          <div className="hero-actions">
            <Button href={p.ctaHref ?? ROUTES.booking} variant="dark">{p.ctaLabel}</Button>
            {p.secondary && <TextLink href={p.secondary.href} tone="ivory">{p.secondary.label}</TextLink>}
          </div>
          {p.note && <p className="hero-note hero-note--light">{p.note}</p>}
        </div>
      </div>
      <figure className="inner-hero__media">
        <img src={p.image} alt={p.imageAlt} width={1200} height={1500} decoding="async" style={p.imagePosition ? { objectPosition: p.imagePosition } : undefined} />
      </figure>
    </section>
  );
}

export function SectionHead({ eyebrow, title, text, id }: { eyebrow?: string; title: ReactNode; text?: string; id?: string }) {
  return (
    <header className="section-head section-head--split" data-reveal>
      <div>
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h2 id={id} className="display display--lg">{title}</h2>
      </div>
      {text && <p className="section-head__text">{text}</p>}
    </header>
  );
}

export type CollectionItem = { n: string; title: string; desc: string; image: string; alt: string; href: string; meta?: string; imagePosition?: string };
/** Asymmetric editorial collection — alternating widths, never identical cards. */
export function EditorialCollection({ items, layout = "five" }: { items: CollectionItem[]; layout?: "five" | "six" }) {
  return (
    <div className={`collection collection--${layout}`}>
      {items.map((it, i) => (
        <article key={it.href} className={`collection__item collection__item--${i}`} data-reveal>
          <a href={it.href} className="collection__media" onClick={(e) => handleNavClick(e, it.href)} aria-label={`Explore ${it.title}`}>
            <img src={it.image} alt={it.alt} width={1100} height={880} loading="lazy" decoding="async" style={it.imagePosition ? { objectPosition: it.imagePosition } : undefined} />
            <span className="collection__num" aria-hidden="true">{it.n}</span>
          </a>
          <div className="collection__body">
            {it.meta && <span className="collection__meta">{it.meta}</span>}
            <h3 className="display display--md">{it.title}</h3>
            <p>{it.desc}</p>
            <TextLink href={it.href}>Explore {it.title.split("&")[0].trim()}</TextLink>
          </div>
        </article>
      ))}
    </div>
  );
}

/** Fine-divider list of areas / concerns with concise descriptions. */
export function DetailList({ items, numbered = true }: { items: { title: string; text: string }[]; numbered?: boolean }) {
  return (
    <ul className="detail-list" data-reveal>
      {items.map((it, i) => (
        <li key={it.title}>
          {numbered && <span className="detail-list__num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>}
          <div><h3>{it.title}</h3><p>{it.text}</p></div>
        </li>
      ))}
    </ul>
  );
}

export function Process({ id, eyebrow, title, intro, steps, tone = "ivory", note }: {
  id?: string; eyebrow?: string; title: ReactNode; intro?: string;
  steps: { title: string; text: string }[]; tone?: "ivory" | "champagne"; note?: string;
}) {
  return (
    <section id={id} className={`section section--${tone}`}>
      <div className="container">
        <SectionHead eyebrow={eyebrow} title={title} text={intro} />
        <ol className="process" data-reveal>
          {steps.map((s, i) => (
            <li key={s.title}>
              <span className="process__num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <h3>{s.title}</h3><p>{s.text}</p>
            </li>
          ))}
        </ol>
        {note && <p className="note">{note}</p>}
      </div>
    </section>
  );
}

export function FaqBlock({ title, intro, faqs, tone = "ivory" }: {
  title?: ReactNode; intro?: string; faqs: { q: string; a: string }[]; tone?: "ivory" | "champagne";
}) {
  return (
    <section className={`section section--${tone} faq`} aria-label="Frequently asked questions">
      <div className="container faq__grid">
        <header className="faq__head" data-reveal>
          <Eyebrow>Before Your Visit</Eyebrow>
          <h2 className="display display--lg">{title ?? <>A few things<br /><em className="display__italic">worth knowing.</em></>}</h2>
          <p>{intro ?? "A thoughtful experience begins with feeling informed. Individual suitability is always confirmed through assessment."}</p>
        </header>
        <div className="faq__body" data-reveal>
          <Accordion defaultOpen={0} variant="faq" items={faqs.map((f, i) => ({ id: `q${i}`, kicker: String(i + 1).padStart(2, "0"), question: f.q, answer: <p>{f.a}</p> }))} />
        </div>
      </div>
    </section>
  );
}

/** Dark olive typographic statement band. */
export function Statement({ eyebrow, title, text, cta }: { eyebrow?: string; title: ReactNode; text?: string; cta?: { label: string; href: string } }) {
  return (
    <section className="section section--olive statement">
      <div className="container statement__inner" data-reveal>
        {eyebrow && <Eyebrow tone="champagne">{eyebrow}</Eyebrow>}
        <h2 className="display display--xl statement__title">{title}</h2>
        {text && <p className="statement__text">{text}</p>}
        {cta && <div className="statement__actions"><Button href={cta.href} variant="dark">{cta.label}</Button></div>}
      </div>
    </section>
  );
}

export function Related({ title = "Continue exploring.", links }: { title?: string; links: { label: string; desc: string; href: string; image: string; alt: string; imagePosition?: string }[] }) {
  return (
    <section className="section section--ivory related">
      <div className="container">
        <SectionHead eyebrow="Related Care" title={<>{title}</>} />
        <div className="related__grid">
          {links.map((l) => (
            <article key={l.href} data-reveal>
              <a href={l.href} className="related__media" onClick={(e) => handleNavClick(e, l.href)} aria-label={`Explore ${l.label}`}>
                <img src={l.image} alt={l.alt} width={900} height={680} loading="lazy" decoding="async" style={l.imagePosition ? { objectPosition: l.imagePosition } : undefined} />
              </a>
              <h3 className="display display--sm">{l.label}</h3>
              <p>{l.desc}</p>
              <TextLink href={l.href}>Explore</TextLink>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export const TREATMENT_LINKS = [
  { key: "neurotoxins", label: "Neurotoxins & Wrinkle Relaxation", href: ROUTES.neurotoxins, image: "/images/refined/card-neurotoxins.jpg", imagePosition: "50% 24%", alt: "Editorial portrait of a woman looking upward with relaxed facial expression against a warm champagne backdrop", desc: "Personalized wrinkle-relaxing treatments designed around facial movement." },
  { key: "fillers", label: "Dermal Fillers & Facial Balancing", href: ROUTES.fillers, image: "/images/refined/card-fillers.jpg", imagePosition: "50% 46%", alt: "Close-up of a gloved aesthetic practitioner performing a gentle lip enhancement procedure in a calm studio setting", desc: "Thoughtfully planned enhancements focused on proportion and harmony." },
  { key: "biostimulators", label: "Biostimulators & Regenerative Aesthetics", href: ROUTES.biostimulators, image: "/images/refined/card-biostimulators.jpg", imagePosition: "50% 22%", alt: "Serene side profile of a mature silver-haired woman dressed in ivory against a muted taupe studio background", desc: "Collagen-stimulating options within a gradual approach to graceful aging." },
  { key: "laser", label: "Laser & Energy-Based Treatments", href: ROUTES.laser, image: "/images/refined/card-laser.jpg", imagePosition: "58% 22%", alt: "Client wearing black protective eyewear during a clinical light-based skin treatment with a handheld device", desc: "Technology-based options for texture, tone, and rejuvenation goals." },
  { key: "skin", label: "Advanced Skin Health", href: ROUTES.skinHealth, image: "/images/refined/card-skin.jpg", imagePosition: "50% 24%", alt: "Woman with eyes closed gently touching her natural radiant cheek during a sunlit skincare moment", desc: "Professional treatments and routines designed around your skin." },
];

export function treatmentCrumbs(current: string): Crumb[] {
  return [
    { label: "Home", href: ROUTES.home },
    { label: "Services", href: ROUTES.services },
    { label: "In-Clinic Aesthetics", href: ROUTES.inClinic },
    { label: current },
  ];
}
export function serviceCrumbs(current: string): Crumb[] {
  return [{ label: "Home", href: ROUTES.home }, { label: "Services", href: ROUTES.services }, { label: current }];
}
