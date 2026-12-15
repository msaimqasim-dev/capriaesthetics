import { useState } from "react";
import { Button, Eyebrow, TextLink } from "../components/ui";
import { ROUTES } from "../lib/router";
import { credentials, provider, site } from "../data/site";

/**
 * Section 03 — Meet Capri & Brand Philosophy
 * Consolidates the former Philosophy and Meet Capri sections directly below
 * the hero so visitors immediately meet the person behind the practice.
 */
export function MeetCapri() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section
      id="meet-capri"
      className="section section--ivory meet"
      aria-labelledby="meet-title"
    >
      <div className="container meet__grid">
        <figure className="meet__figure" data-reveal>
          <div className="meet__frame">
            {provider.portrait ? (
              <picture>
                {provider.portraitMobile && (
                  <source
                    media="(max-width: 767px)"
                    srcSet={provider.portraitMobile}
                    width={640}
                    height={793}
                  />
                )}
                <img
                  src={provider.portrait}
                  alt={provider.portraitAlt}
                  width={960}
                  height={1190}
                  loading="eager"
                  decoding="async"
                />
              </picture>
            ) : (
              <div className="monogram" role="img" aria-label="Capri Wagenti monogram">
                <span className="monogram__initials" aria-hidden="true">
                  {provider.initials}
                </span>
                <span className="monogram__name" aria-hidden="true">
                  {provider.name}
                </span>
                <span className="monogram__cred" aria-hidden="true">
                  {provider.credentials}
                </span>
              </div>
            )}
          </div>
          <figcaption className="meet__caption">
            <strong>
              {provider.name}, {provider.credentials}
            </strong>
            <span>{provider.roleShort}</span>
          </figcaption>
        </figure>

        <div className="meet__copy" data-reveal>
          <Eyebrow>The Person Behind Capri Aesthetics</Eyebrow>
          <h2 id="meet-title" className="display display--xl">
            Meet Capri.
          </h2>
          <p className="meet__statement">{site.tagline}</p>

          <div className="meet__bio">
            {provider.introParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <blockquote className="pullquote">
            <p>“{site.philosophy}”</p>
          </blockquote>

          <ul className="credentials" aria-label="Credentials and background">
            {credentials.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <div
            id="meet-full-bio"
            className={`meet__drawer ${expanded ? "is-open" : ""}`}
            aria-hidden={!expanded}
          >
            <div className="meet__drawer-inner">
              <div className="meet__drawer-content">
                <h3 className="meet__drawer-heading">Full Story &amp; Mission</h3>
                {provider.fullBiography.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
                <p className="meet__mission">{provider.missionStatement}</p>
              </div>
            </div>
          </div>

          <div className="meet__actions">
            <Button href={ROUTES.meetCapri} variant="light">
              Meet Capri
            </Button>
            <button
              type="button"
              className="textlink textlink--olive"
              aria-expanded={expanded}
              aria-controls="meet-full-bio"
              onClick={() => setExpanded((v) => !v)}
            >
              <span>{expanded ? "Close Full Story" : "Read Full Story"}</span>
              <span className="textlink__arrow" aria-hidden="true">
                {expanded ? "−" : "→"}
              </span>
            </button>
            <TextLink href={site.instagram.url} external arrow="↗">
              {site.instagram.handle}
            </TextLink>
          </div>
        </div>
      </div>
    </section>
  );
}
