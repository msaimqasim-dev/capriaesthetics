import { Accordion, Button, Eyebrow, TextLink } from "../components/ui";
import { preselectInquiry } from "../lib/booking";
import { conciergeServices } from "../data/site";

/**
 * Section 07 — Consolidated Concierge Experiences & Private Events
 * Part A: Full-bleed residential banner with overlapping dark olive panel
 * Part B: Compact numbered concierge service index (with inclusive care accent)
 * Part C: Integrated horizontal Private Events feature
 */
export function Concierge() {
  const visible = conciergeServices.filter((c) => c.visible);

  const items = visible.map((c, idx) => ({
    id: c.id,
    kicker: String(idx + 1).padStart(2, "0"),
    question: c.title,
    answer: (
      <>
        <p>{c.description}</p>
        <TextLink href="#contact" onClick={() => preselectInquiry(c.inquiryOption)}>
          Inquire about {c.title.toLowerCase()}
        </TextLink>
      </>
    ),
  }));

  return (
    <section id="concierge" className="concierge-story" aria-labelledby="concierge-title">
      {/* Part A — Cinematic residential banner */}
      <div className="concierge-banner">
        <img
          className="concierge-banner__img"
          src="/images/concierge/concierge-banner.webp"
          alt="Warm neutral private living room with beige sofa, camel throw, and natural daylight"
          width={1800}
          height={980}
          loading="lazy"
          decoding="async"
        />
        <div className="concierge-banner__shade" aria-hidden="true" />
        <div className="container concierge-banner__inner">
          <div className="concierge-panel" data-reveal>
            <Eyebrow tone="champagne">Concierge Aesthetics &amp; Wellness</Eyebrow>
            <h2 id="concierge-title" className="display display--lg">
              Aesthetics,
              <em className="display__italic"> delivered with intention.</em>
            </h2>
            <p>
              A more flexible approach to aesthetic care through private group experiences,
              personalized skincare consultations, and virtual support.
            </p>
            <div className="concierge-panel__actions">
              <Button href="#concierge-index" variant="dark">
                Explore Concierge Services
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Part B — Compact numbered service index */}
      <div id="concierge-index" className="section--champagne concierge-body">
        <div className="container">
          <div className="concierge-index">
            <div className="concierge-index__lead" data-reveal>
              <h3 className="display display--md">Care that fits your lifestyle.</h3>
              <p>
                Designed for women and men seeking private group experiences, virtual skincare and
                hair restoration pathways, and approved mobile appointments across Scottsdale and
                Phoenix.
              </p>
              <figure className="concierge-index__thumb">
                <img
                  src="/images/editorial/mens-aesthetics-portrait.webp"
                  alt="Editorial portrait of a man seated in soft natural light against a warm neutral wall; illustrative lifestyle photography"
                  width={720}
                  height={900}
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>Thoughtful, gender-inclusive care &amp; consultations.</figcaption>
              </figure>
            </div>

            <div className="concierge-index__list" data-reveal>
              <Accordion items={items} defaultOpen={0} variant="service" />
              <p className="note">
                Prescription skincare and hair restoration require medical evaluation and approval
                from an authorized prescribing provider. Capri Wagenti, BSN, RN, does not
                independently prescribe medication.
              </p>
            </div>
          </div>

          {/* Part C — Integrated horizontal Private Events feature */}
          <div id="private-events" className="events-feature" data-reveal>
            <div className="events-feature__media">
              <img
                src="/images/concierge/private-events.webp"
                alt="Three women laughing and relaxing together on a warm taupe sofa in a sunlit neutral room; illustrative social gathering photography"
                width={1200}
                height={750}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="events-feature__copy">
              <span className="events-feature__label">Private Aesthetic Events</span>
              <h3 className="display display--md">Beautiful moments, shared together.</h3>
              <p>
                Thoughtfully coordinated private group appointments, bridal celebrations, and
                aesthetic experiences designed around your gathering.
              </p>
              <div className="events-feature__actions">
                <Button
                  href="#contact"
                  variant="light"
                  onClick={() => preselectInquiry("Private events")}
                >
                  Plan a Private Event
                </Button>
              </div>
              <p className="events-feature__note">
                Subject to individual suitability, appropriate clinical arrangements, and
                scheduling.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
