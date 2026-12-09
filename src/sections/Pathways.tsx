import { TextLink } from "../components/ui";
import { preselectInquiry } from "../lib/booking";

/**
 * Section 04 — Two Patient Pathways
 * Un-boxed editorial image-led panels separating In-Clinic Aesthetics
 * (primary for individual injectables) from Concierge Experiences.
 */
export function Pathways() {
  return (
    <section
      id="experiences"
      className="section section--champagne pathways"
      aria-labelledby="pathways-title"
    >
      <div className="container">
        <header className="section-head section-head--split" data-reveal>
          <div>
            <h2 id="pathways-title" className="display display--lg">
              Two experiences, <em className="display__italic">one standard</em> of care.
            </h2>
          </div>
          <p className="section-head__text">
            Individual injectable appointments are centered in the clinic, while concierge care
            prioritizes private group gatherings and virtual consultations.
          </p>
        </header>

        <div className="pathways__grid">
          <article className="pathway" data-reveal>
            <a href="#in-clinic" className="pathway__media" tabIndex={-1} aria-hidden="true">
              <img
                src="/images/editorial/clinic-experience.webp"
                alt="Aesthetic specialist consulting with a client in a serene warm-toned treatment room; illustrative clinical photography"
                width={1100}
                height={880}
                loading="lazy"
                decoding="async"
              />
            </a>
            <div className="pathway__body">
              <span className="pathway__num">01 · In-Clinic · Scottsdale</span>
              <h3 className="display display--md">The Clinic Experience</h3>
              <p>
                Discover advanced aesthetic treatment options in a professional clinical setting in
                Scottsdale, from facial balancing and injectables to skin rejuvenation and laser
                treatments.
              </p>
              <div className="pathway__actions">
                <TextLink href="#in-clinic" tone="olive">
                  Explore In-Clinic Aesthetics
                </TextLink>
              </div>
            </div>
          </article>

          <article className="pathway" data-reveal>
            <a href="#concierge" className="pathway__media" tabIndex={-1} aria-hidden="true">
              <img
                src="/images/concierge/concierge-pathway.webp"
                alt="Woman practicing relaxed skincare in soft natural daylight at home; illustrative lifestyle photography"
                width={1100}
                height={880}
                loading="lazy"
                decoding="async"
              />
            </a>
            <div className="pathway__body">
              <span className="pathway__num">02 · Concierge · Scottsdale &amp; Phoenix</span>
              <h3 className="display display--md">Aesthetics, Delivered</h3>
              <p>
                Discover a more personal approach to aesthetic care through private group
                experiences, virtual consultations, and approved concierge services.
              </p>
              <div className="pathway__actions">
                <TextLink href="#concierge" tone="olive">
                  Explore Concierge Experiences
                </TextLink>
                <a
                  href="#contact"
                  className="pathway__sub"
                  onClick={() => preselectInquiry("Private events")}
                >
                  Private Events ↗
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
