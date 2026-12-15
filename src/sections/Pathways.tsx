import { TextLink } from "../components/ui";
import { preselectInquiry } from "../lib/booking";
import { ROUTES } from "../lib/router";

/**
 * Section 04 — Two Patient Pathways
 * Un-boxed editorial image-led panels separating In-Clinic Aesthetics
 * (primary for individual injectables) from Concierge Experiences.
 */
export function Pathways() {
  return (
    <section
      id="experiences"
      className="section section--ivory pathways"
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
            Visit Capri for individual aesthetic care in Scottsdale or inquire about a private
            group experience in Scottsdale and Phoenix.
          </p>
        </header>

        <div className="pathways__grid">
          <article className="pathway" data-reveal>
            <a href={ROUTES.inClinic} className="pathway__media" tabIndex={-1} aria-hidden="true">
              <img
                src="/images/refined/home-pathway-clinic.jpg"
                alt="Aesthetician gently assessing a client's skin inside a sunlit, warm ivory treatment suite"
                width={1600}
                height={1067}
                loading="lazy"
                decoding="async"
                style={{ objectPosition: "50% 30%" }}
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
                <TextLink href={ROUTES.inClinic} tone="olive">
                  Explore In-Clinic Aesthetics
                </TextLink>
              </div>
            </div>
          </article>

          <article className="pathway" data-reveal>
            <a href={ROUTES.events} className="pathway__media" tabIndex={-1} aria-hidden="true">
              <img
                src="/images/refined/home-pathway-events.jpg"
                alt="A bride and her bridesmaids in satin robes gather in a softly lit room"
                width={1600}
                height={1067}
                loading="lazy"
                decoding="async"
              />
            </a>
            <div className="pathway__body">
              <span className="pathway__num">02 · Scottsdale &amp; Phoenix</span>
              <h3 className="display display--md">Private Aesthetic Events</h3>
              <p>
                Plan a bridal celebration or an intimate aesthetic gathering, with an individual
                assessment for each guest interested in treatment.
              </p>
              <div className="pathway__actions">
                <TextLink href={ROUTES.concierge} tone="olive">
                  Explore Group Experiences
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
