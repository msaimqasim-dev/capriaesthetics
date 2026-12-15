import { useState, type FormEvent } from "react";
import { Button, Eyebrow, TextLink } from "../components/ui";
import { EditorialCta } from "../components/inner";
import { handleNavClick, ROUTES } from "../lib/router";
import { inquiryOptions, provider, site } from "../data/site";

/* ------------------------------------------------------------------
 * Phase 3 — Page 03: Let's Connect (/lets-connect)
 * Warm, personal contact page using authentic portrait of Capri.
 * ------------------------------------------------------------------ */

export function LetsConnectPage() {
  const [interest, setInterest] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
  };

  return (
    <>
      {/* 01 — Warm Ivory & Champagne Split Hero */}
      <section className="connect-hero" aria-labelledby="connect-hero-title">
        <div className="container connect-hero__grid">
          <div className="connect-hero__copy" data-reveal>
            <Eyebrow>Let&apos;s Connect</Eyebrow>
            <h1 id="connect-hero-title" className="display display--xl connect-hero__title">
              A conversation <em className="display__italic">starts here.</em>
            </h1>
            <p className="connect-hero__desc">
              Have questions about aesthetic treatments, appointments, private events or
              collaborations? I&apos;d love to hear from you.
            </p>
            <div className="connect-hero__quick">
              <a
                href={site.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="textlink textlink--olive"
              >
                <span>Instagram {site.instagram.handle}</span>
                <span className="textlink__arrow" aria-hidden="true">↗</span>
              </a>
              <a href="#inquiry-form" className="btn btn--light">
                <span>Send an Inquiry</span>
                <span className="btn__arrow" aria-hidden="true">→</span>
              </a>
            </div>
            <p className="connect-hero__loc">
              {provider.name}, {provider.credentials} · Scottsdale &amp; Phoenix, Arizona
            </p>
          </div>

          <figure className="connect-hero__figure" data-reveal>
            <div className="connect-hero__frame">
              <img
                src={provider.portrait ?? "/images/provider/capri-wagenti-portrait.webp"}
                alt={provider.portraitAlt}
                width={960}
                height={1190}
                decoding="async"
              />
            </div>
            <figcaption className="connect-hero__caption">
              {provider.name}, {provider.credentials} — {provider.roleShort}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 02 — Contact Information Strip */}
      <section className="section section--ivory connect-info" aria-label="Contact information">
        <div className="container">
          <div className="connect-info__grid" data-reveal>
            <div className="connect-info__item">
              <span className="connect-info__icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
                </svg>
              </span>
              <span className="connect-info__label">Instagram</span>
              <a
                href={site.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="connect-info__value connect-info__link"
              >
                {site.instagram.handle} ↗
              </a>
            </div>

            <div className="connect-info__item">
              <span className="connect-info__icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                  <path d="M12 21s-7-5.7-7-11a7 7 0 1 1 14 0c0 5.3-7 11-7 11Z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
              </span>
              <span className="connect-info__label">Primary Location</span>
              <span className="connect-info__value">Scottsdale &amp; Phoenix, Arizona</span>
            </div>
          </div>
        </div>
      </section>

      {/* 03 — Inquiry Form */}
      <section id="inquiry-form" className="section section--champagne connect-form-sec" aria-labelledby="inquiry-heading">
        <div className="container connect-form-sec__grid">
          <div className="connect-form-sec__lead" data-reveal>
            <Eyebrow>Inquiry Form</Eyebrow>
            <h2 id="inquiry-heading" className="display display--lg">
              How can I <em className="display__italic">help you?</em>
            </h2>
            <p>
              Whether you&apos;re exploring a treatment, planning a private aesthetic gathering, or
              reaching out regarding a partnership, share a brief note below.
            </p>
            <div className="connect-form-sec__aside">
              <p className="connect-form-sec__aside-title">Looking to book directly?</p>
              <p>
                Explore in-clinic appointments, private events, and virtual consultations.
              </p>
              <TextLink href={ROUTES.booking} tone="olive">
                View Booking Pathways
              </TextLink>
            </div>
          </div>

          <form className="form connect-form" onSubmit={onSubmit} noValidate data-reveal>
            <div className="form__row">
              <div className="field">
                <label htmlFor="lc-first">First Name</label>
                <input id="lc-first" name="firstName" type="text" autoComplete="given-name" required />
              </div>
              <div className="field">
                <label htmlFor="lc-last">Last Name</label>
                <input id="lc-last" name="lastName" type="text" autoComplete="family-name" required />
              </div>
            </div>

            <div className="form__row">
              <div className="field">
                <label htmlFor="lc-email">Email Address</label>
                <input id="lc-email" name="email" type="email" autoComplete="email" required />
              </div>
              <div className="field">
                <label htmlFor="lc-phone">
                  Phone Number <span className="field__opt">(optional)</span>
                </label>
                <input id="lc-phone" name="phone" type="tel" autoComplete="tel" />
              </div>
            </div>

            <div className="field">
              <label htmlFor="lc-interest">I&apos;m Interested In</label>
              <select
                id="lc-interest"
                name="interest"
                value={interest}
                onChange={(e) => setInterest(e.target.value)}
                required
              >
                <option value="">Select an option</option>
                {inquiryOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            {interest === "Private events" && (
              <p className="connect-form__event-note">
                Planning a gathering? Visit our{" "}
                <a
                  href={ROUTES.events}
                  className="inline-link"
                  onClick={(e) => handleNavClick(e, ROUTES.events)}
                >
                  Private Events page
                </a>{" "}
                for date, group size, and location details.
              </p>
            )}

            <div className="field">
              <label htmlFor="lc-message">Message / Comments</label>
              <textarea
                id="lc-message"
                name="message"
                rows={5}
                placeholder="Share a short note about your inquiry"
                required
              />
            </div>

            <p className="form__privacy">
              Please do not submit sensitive medical information, medical histories or clinical
              photographs through this general inquiry form. Medical information should be shared
              only through the appropriate secure clinical platform.
            </p>

            <div className="form__actions">
              <button type="submit" className="btn btn--light">
                <span>Send Inquiry</span>
                <span className="btn__arrow" aria-hidden="true">→</span>
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* 04 — Social Connection */}
      <section className="section section--olive connect-social" aria-labelledby="social-title">
        <div className="container connect-social__grid">
          <div className="connect-social__copy" data-reveal>
            <Eyebrow tone="champagne">Social Connection</Eyebrow>
            <h2 id="social-title" className="display display--xl">
              Follow <em className="display__italic">along.</em>
            </h2>
            <p className="connect-social__desc">
              Join me on Instagram for aesthetic education, skincare conversations and a closer look
              at my approach to personalized care.
            </p>
            <p className="connect-social__handle">{site.instagram.handle}</p>
            <div className="connect-social__actions">
              <Button href={site.instagram.url} variant="dark" external arrow="diag">
                Visit Instagram
              </Button>
              <TextLink href={ROUTES.edit} tone="champagne">
                Read The Aesthetic Edit
              </TextLink>
            </div>
          </div>
          <figure className="connect-social__media" data-reveal>
            <img
              src="/images/phase3/connect-social.jpg"
              alt="Thoughtful editorial beauty portrait in warm neutral studio lighting"
              width={1000}
              height={1250}
              loading="lazy"
              decoding="async"
            />
            <figcaption>Education, perspective, and everyday skincare conversations.</figcaption>
          </figure>
        </div>
      </section>

      {/* 05 — Closing CTA */}
      <EditorialCta
        eyebrow="Next Steps"
        title={
          <>
            I look forward to <em className="display__italic">connecting.</em>
          </>
        }
        text="Get in touch about an in-clinic appointment, a private event, or a virtual consultation."
        image="/images/refined/connect-closing.jpg"
        imageAlt="Warm editorial beauty portrait bathed in dappled golden sunlight against a textured sandstone wall"
        imagePosition="50% 24%"
        primaryHref={ROUTES.booking}
        primaryLabel="Book With Capri"
        secondaryHref={ROUTES.meetCapri}
        secondaryLabel="Meet Capri"
      />
    </>
  );
}
