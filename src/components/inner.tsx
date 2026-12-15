import type { ReactNode } from "react";
import { Button, Eyebrow, TextLink } from "./ui";
import { handleNavClick, ROUTES } from "../lib/router";

/* ------------------------------------------------------------------
 * Reusable inner-page design foundation (Phase 1)
 * Editorial split hero · image/text splits · photo banners ·
 * numbered sections · credentials · editorial CTAs
 * ------------------------------------------------------------------ */

export function InnerHero({
  eyebrow,
  title,
  subtitle,
  description,
  image,
  imageAlt,
  imageCaption,
  primaryHref = ROUTES.booking,
  primaryLabel = "Book With Capri",
  secondaryHref,
  secondaryLabel,
  id = "top",
}: {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  description?: string;
  image: string;
  imageAlt: string;
  imageCaption?: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  id?: string;
}) {
  return (
    <section id={id} className="inner-hero" aria-labelledby="inner-hero-title">
      <div className="inner-hero__copy">
        <div className="inner-hero__copy-inner" data-reveal>
          <Eyebrow tone="champagne">{eyebrow}</Eyebrow>
          <h1 id="inner-hero-title" className="display display--xl inner-hero__title">
            {title}
          </h1>
          {subtitle && <p className="inner-hero__subtitle">{subtitle}</p>}
          {description && <p className="inner-hero__desc">{description}</p>}
          <div className="inner-hero__ctas">
            <Button href={primaryHref} variant="dark">
              {primaryLabel}
            </Button>
            {secondaryHref && secondaryLabel && (
              <TextLink href={secondaryHref} tone="ivory" arrow="↓">
                {secondaryLabel}
              </TextLink>
            )}
          </div>
        </div>
      </div>
      <figure className="inner-hero__media">
        <img src={image} alt={imageAlt} width={1200} height={1500} decoding="async" />
        {imageCaption && <figcaption className="inner-hero__caption">{imageCaption}</figcaption>}
      </figure>
    </section>
  );
}

export function SplitSection({
  id,
  eyebrow,
  title,
  children,
  image,
  imageAlt,
  imageCaption,
  imagePosition,
  portrait = false,
  flip = false,
  tone = "ivory",
  className = "",
}: {
  id?: string;
  eyebrow?: string;
  title: ReactNode;
  children: ReactNode;
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
  imagePosition?: string;
  portrait?: boolean;
  flip?: boolean;
  tone?: "ivory" | "champagne" | "olive";
  className?: string;
}) {
  return (
    <section id={id} className={`section section--${tone} split-section ${flip ? "split-section--flip" : ""} ${className}`} aria-labelledby={id ? `${id}-title` : undefined}>
      <div className="container split-section__grid">
        {image && (
          <figure className="split-section__figure" data-reveal>
            <div className={`split-section__frame ${portrait ? "split-section__frame--portrait" : ""}`}>
              <img src={image} alt={imageAlt ?? ""} width={1100} height={portrait ? 1375 : 880} loading="lazy" decoding="async" style={imagePosition ? { objectPosition: imagePosition } : undefined} />
            </div>
            {imageCaption && <figcaption className="split-section__caption">{imageCaption}</figcaption>}
          </figure>
        )}
        <div className="split-section__copy" data-reveal>
          {eyebrow && <Eyebrow tone={tone === "olive" ? "champagne" : "olive"}>{eyebrow}</Eyebrow>}
          <h2 id={id ? `${id}-title` : undefined} className="display display--lg split-section__title">
            {title}
          </h2>
          <div className="split-section__body">{children}</div>
        </div>
      </div>
    </section>
  );
}

export function PhotoBanner({
  image,
  imageAlt,
  imagePosition,
  eyebrow,
  title,
  text,
  ctaHref,
  ctaLabel,
  tone = "dark",
}: {
  image: string;
  imageAlt: string;
  imagePosition?: string;
  eyebrow?: string;
  title: ReactNode;
  text?: string;
  ctaHref?: string;
  ctaLabel?: string;
  tone?: "dark" | "light";
}) {
  return (
    <section className={`photo-banner photo-banner--${tone}`} aria-label={typeof title === "string" ? title : undefined}>
      <img className="photo-banner__img" src={image} alt={imageAlt} width={1800} height={900} loading="lazy" decoding="async" style={imagePosition ? { objectPosition: imagePosition } : undefined} />
      <div className="photo-banner__shade" aria-hidden="true" />
      <div className="container photo-banner__inner">
        <div className="photo-banner__panel" data-reveal>
          {eyebrow && <Eyebrow tone="champagne">{eyebrow}</Eyebrow>}
          <h2 className="display display--lg">{title}</h2>
          {text && <p>{text}</p>}
          {ctaHref && ctaLabel && (
            <div className="photo-banner__actions">
              <Button href={ctaHref} variant="dark">
                {ctaLabel}
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function NumberedSection({
  id,
  eyebrow,
  title,
  intro,
  items,
  tone = "ivory",
}: {
  id?: string;
  eyebrow?: string;
  title: ReactNode;
  intro?: string;
  items: { n: string; title: string; text: string }[];
  tone?: "ivory" | "champagne";
}) {
  return (
    <section id={id} className={`section section--${tone} numbered-section`} aria-labelledby={id ? `${id}-title` : undefined}>
      <div className="container">
        <header className="section-head section-head--split" data-reveal>
          <div>
            {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
            <h2 id={id ? `${id}-title` : undefined} className="display display--lg">
              {title}
            </h2>
          </div>
          {intro && <p className="section-head__text">{intro}</p>}
        </header>
        <ol className="numbered-list" data-reveal>
          {items.map((item) => (
            <li key={item.n} className="numbered-list__item">
              <span className="numbered-list__num" aria-hidden="true">{item.n}</span>
              <div>
                <h3 className="numbered-list__heading">{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function CredentialLayout({
  id,
  eyebrow,
  title,
  intro,
  groups,
  note,
  children,
}: {
  id?: string;
  eyebrow?: string;
  title: ReactNode;
  intro?: string;
  groups: { heading: string; items: string[] }[];
  note?: string;
  children?: ReactNode;
}) {
  return (
    <section id={id} className="section section--ivory credentials-section" aria-labelledby={id ? `${id}-title` : undefined}>
      <div className="container">
        <header className="section-head section-head--split" data-reveal>
          <div>
            {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
            <h2 id={id ? `${id}-title` : undefined} className="display display--lg">
              {title}
            </h2>
          </div>
          {intro && <p className="section-head__text">{intro}</p>}
        </header>
        <div className="credentials-layout" data-reveal>
          {groups.map((g) => (
            <div key={g.heading} className="credentials-layout__group">
              <h3 className="credentials-layout__heading">{g.heading}</h3>
              <ul>
                {g.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {children}
        {note && <p className="note credentials-section__note">{note}</p>}
      </div>
    </section>
  );
}

export function EditorialCta({
  eyebrow,
  title,
  text,
  image,
  imageAlt,
  imagePosition,
  primaryHref = ROUTES.booking,
  primaryLabel = "Book With Capri",
  secondaryHref = ROUTES.connect,
  secondaryLabel = "Let's Connect",
}: {
  eyebrow?: string;
  title: ReactNode;
  text?: string;
  image?: string;
  imageAlt?: string;
  imagePosition?: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <section className="editorial-cta" aria-labelledby="editorial-cta-title">
      {image && (
        <>
          <img className="editorial-cta__img" src={image} alt={imageAlt ?? ""} width={1800} height={1000} loading="lazy" decoding="async" style={imagePosition ? { objectPosition: imagePosition } : undefined} />
          <div className="editorial-cta__shade" aria-hidden="true" />
        </>
      )}
      <div className="container editorial-cta__inner" data-reveal>
        {eyebrow && <Eyebrow tone="champagne">{eyebrow}</Eyebrow>}
        <h2 id="editorial-cta-title" className="display display--xl editorial-cta__title">
          {title}
        </h2>
        {text && <p className="editorial-cta__text">{text}</p>}
        <div className="editorial-cta__actions">
          <Button href={primaryHref} variant="dark">
            {primaryLabel}
          </Button>
          <Button href={secondaryHref} variant="ghost">
            {secondaryLabel}
          </Button>
        </div>
      </div>
    </section>
  );
}

export function PathwayLinks({
  links,
}: {
  links: { label: string; href: string; desc?: string }[];
}) {
  return (
    <div className="pathway-links">
      {links.map((l) => (
        <a key={l.href} href={l.href} className="pathway-link" onClick={(e) => handleNavClick(e, l.href)}>
          <span className="pathway-link__label">{l.label}</span>
          {l.desc && <span className="pathway-link__desc">{l.desc}</span>}
          <span className="pathway-link__arrow" aria-hidden="true">→</span>
        </a>
      ))}
    </div>
  );
}
