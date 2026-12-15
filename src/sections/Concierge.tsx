import { Accordion, Button, Eyebrow, TextLink } from "../components/ui";
import { preselectInquiry } from "../lib/booking";
import { ROUTES } from "../lib/router";
import { conciergeServices } from "../data/site";

/**
 * Section 07 — Consolidated Concierge Experiences & Private Events
 * Part A: Full-bleed residential banner with overlapping dark olive panel
 * Part B: Compact numbered concierge service index (with inclusive care accent)
 * Part C: Integrated horizontal Private Events feature
 */
export function Concierge() {
  const visible = conciergeServices.filter((c) => c.visible);
  const serviceRoutes: Record<string, string> = {
    "private-events": ROUTES.events,
    "virtual-consultations": ROUTES.virtual,
  };

  const items = visible.map((c, idx) => ({
    id: c.id,
    kicker: String(idx + 1).padStart(2, "0"),
    question: c.title,
    answer: (
      <>
        <p>{c.description}</p>
        <div className="concierge-item__actions">
          {serviceRoutes[c.id] && (
            <TextLink href={serviceRoutes[c.id]}>
              Explore {c.title}
            </TextLink>
          )}
          <TextLink href="#contact" onClick={() => preselectInquiry(c.inquiryOption)}>
            Inquire
          </TextLink>
        </div>
      </>
    ),
  }));

  return (
    <section id="concierge" className="concierge-story" aria-labelledby="concierge-title">
      {/* Part A — Cinematic residential banner */}
      <div className="concierge-banner">
        <img
          className="concierge-banner__img"
          src="/images/refined/home-concierge-banner.jpg"
          alt="A bride and her makeup artist in a light-filled room during wedding preparations"
          width={1600}
          height={1068}
          loading="lazy"
          decoding="async"
          style={{ objectPosition: "72% 42%" }}
        />
        <div className="concierge-banner__shade" aria-hidden="true" />
        <div className="container concierge-banner__inner">
          <div className="concierge-panel" data-reveal>
            <Eyebrow tone="champagne">Concierge Aesthetics</Eyebrow>
            <h2 id="concierge-title" className="display display--lg">
              Aesthetics for
              <em className="display__italic"> special occasions.</em>
            </h2>
            <p>
              Plan a private aesthetic experience for a bridal celebration or an intimate
              gathering in Scottsdale or Phoenix.
            </p>
            <div className="concierge-panel__actions">
              <Button href={ROUTES.concierge} variant="dark">
                Explore Private Experiences
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Part B — Compact numbered service index */}
      <div id="concierge-index" className="section--ivory concierge-body">
        <div className="container">
          <div className="concierge-index">
            <div className="concierge-index__lead" data-reveal>
              <h3 className="display display--md">Care that fits your lifestyle.</h3>
              <p>
                Choose an experience for your group or start with a virtual conversation about
                your individual aesthetic goals.
              </p>
              <figure className="concierge-index__thumb">
                <img
                  src="/images/refined/home-care-lifestyle.jpg"
                  alt="A practitioner checks a handheld treatment device beside a patient in a clinic"
                  width={1600}
                  height={1067}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: "50% 42%" }}
                />
                <figcaption>Individual aesthetic care is available in the Scottsdale clinic.</figcaption>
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
                alt="Three women laughing and relaxing together on a warm taupe sofa in a sunlit neutral room"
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
                  href={ROUTES.events}
                  variant="light"
                  onClick={() => preselectInquiry("Private events")}
                >
                  Plan a Private Event
                </Button>
              </div>
              <p className="events-feature__note">
                Every guest receives an individual assessment, and treatments follow appropriate clinical arrangements.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
