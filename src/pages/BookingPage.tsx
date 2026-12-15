import { Button, Eyebrow, TextLink } from "../components/ui";
import { EditorialCta } from "../components/inner";
import { FaqBlock } from "../components/service";
import { ROUTES } from "../lib/router";

/* ------------------------------------------------------------------
 * Phase 3 — Page 04: Book With Capri (/booking)
 * Editorial appointment and event inquiry hub.
 * ------------------------------------------------------------------ */

const BOOKING_FAQS = [
  {
    q: "How do I book an appointment with Capri?",
    a: "Choose an in-clinic appointment, a private event inquiry, or a virtual consultation. Share the treatment or experience you have in mind so Capri can guide you through the next steps.",
  },
  {
    q: "Where are in-clinic appointments available?",
    a: "In-clinic appointments take place in Scottsdale, Arizona. Contact Capri for appointment details.",
  },
  {
    q: "Are private group appointments available?",
    a: "Yes — private group experiences, bridal celebrations, and intimate aesthetic gatherings are planned for Scottsdale, Phoenix, and select locations across the Valley, subject to individual suitability assessments and clinical arrangements.",
  },
  {
    q: "Can I discuss skincare and hair restoration virtually?",
    a: "Yes. Virtual consultations are remote conversations regarding skincare concerns, hair restoration interests, aesthetic goals, and preparing for an in-clinic visit, subject to applicable service areas and provider requirements.",
  },
  {
    q: "Do prescription treatments require a medical consultation?",
    a: "Yes. Capri Wagenti, BSN, RN, is a registered nurse and Family Nurse Practitioner student — not an independent prescribing practitioner. Prescription skincare and hair restoration require appropriate medical evaluation and approval from an authorized prescribing provider.",
  },
  {
    q: "How do I inquire about a private event?",
    a: "Visit the Private Events page to share your preferred date, approximate group size, and event location in the Valley, or send a note through Let's Connect.",
  },
];

export function BookingPage() {
  return (
    <>
      {/* 01 — Elegant Ivory Booking Hero */}
      <section className="book-hero" aria-labelledby="book-hero-title">
        <div className="container book-hero__grid">
          <div className="book-hero__copy" data-reveal>
            <Eyebrow>Your Next Step</Eyebrow>
            <h1 id="book-hero-title" className="display display--xl book-hero__title">
              Begin your <em className="display__italic">aesthetic journey.</em>
            </h1>
            <p className="book-hero__desc">
              Choose your preferred experience and discover the right starting point for your
              aesthetic and wellness goals.
            </p>
            <nav className="book-hero__jump" aria-label="Jump to booking pathway">
              <a href="#pathway-clinic">01 · In-Clinic</a>
              <a href="#pathway-events">02 · Private Events</a>
              <a href="#pathway-virtual">03 · Virtual</a>
            </nav>
            <p className="book-hero__note">
              Every pathway begins with an individual assessment, so recommendations always reflect
              your features, skin, and goals.
            </p>
          </div>
          <figure className="book-hero__media" data-reveal>
            <img
              src="/images/refined/booking-hero.jpg"
              alt="Serene luxury aesthetic still life with draped ivory linen, soft amber glass candle, and warm sunlight"
              width={1600}
              height={2406}
              decoding="async"
              style={{ objectPosition: "50% 84%" }}
            />
          </figure>
        </div>
      </section>

      {/* Booking pathways */}

      {/* OPTION 01 — In-Clinic Appointments (MOST PROMINENT) */}
      <section
        id="pathway-clinic"
        className="section section--ivory pathway-band pathway-band--lead"
        aria-labelledby="opt-clinic-title"
      >
        <div className="container pathway-band__grid">
          <figure className="pathway-band__media pathway-band__media--lead" data-reveal>
            <img
              src="/images/refined/booking-clinic.jpg"
              alt="Bright minimalist aesthetic clinic treatment room featuring a crisp ivory treatment bed and warm wood floors"
              width={1600}
              height={1067}
              loading="lazy"
              decoding="async"
            />
            <span className="pathway-band__tag">Primary Pathway · Scottsdale</span>
          </figure>
          <div className="pathway-band__copy" data-reveal>
            <span className="pathway-band__num">Option 01 · In-Clinic Appointments</span>
            <h2 id="opt-clinic-title" className="display display--xl">
              The Clinic <em className="display__italic">Experience.</em>
            </h2>
            <p className="pathway-band__desc">
              Cosmetic injectables in Scottsdale, facial balancing, laser treatments, and personalized skin
              rejuvenation with an aesthetic nurse injector in a professional clinical setting.
            </p>

            <dl className="pathway-meta">
              <div><dt>Location</dt><dd>Scottsdale, Arizona</dd></div>
              <div><dt>Best For</dt><dd>Individual injectable appointments, laser, and advanced skin health</dd></div>
              <div><dt>Your Visit</dt><dd>Consultation and assessment, personalized planning, treatment, and follow-up</dd></div>
              <div><dt>Provider</dt><dd>Capri Wagenti, BSN, RN — aesthetic nurse injector</dd></div>
            </dl>

            <div className="pathway-band__actions">
              <Button href={ROUTES.connect} variant="light">
                Book With Capri, RN In Clinic
              </Button>
              <TextLink href={ROUTES.inClinic} tone="olive">
                Explore In-Clinic Services
              </TextLink>
            </div>
          </div>
        </div>
      </section>

      {/* Private event planning */}
      <section
        id="pathway-concierge"
        className="section section--champagne pathway-band pathway-band--flip"
        aria-labelledby="opt-concierge-title"
      >
        <div className="container pathway-band__grid">
          <div className="pathway-band__copy" data-reveal>
            <Eyebrow>Planning a private event</Eyebrow>
            <h2 id="opt-concierge-title" className="display display--lg">
              A gathering, <em className="display__italic">thoughtfully planned.</em>
            </h2>
            <p className="pathway-band__desc">
              Bring together a small group for a bridal celebration or private aesthetic experience
              in Scottsdale or Phoenix.
            </p>

            <dl className="pathway-meta pathway-meta--champagne">
              <div><dt>Service Areas</dt><dd>Scottsdale and Phoenix, Arizona</dd></div>
              <div><dt>What to Share</dt><dd>Your preferred date, neighborhood, and approximate group size</dd></div>
            </dl>

            <p className="pathway-band__note">
              Capri plans each event around the setting and group. Guests interested in treatment
              receive an individual assessment.
            </p>

            <div className="pathway-band__actions">
              <Button href={`${ROUTES.events}#inquire`} variant="light">
                Inquire About a Private Event
              </Button>
              <TextLink href={ROUTES.events} tone="olive">
                Explore Private Events
              </TextLink>
            </div>
          </div>
          <figure className="pathway-band__media" data-reveal>
            <img
              src="/images/refined/booking-concierge.jpg"
              alt="A bridesmaid adjusts the bride’s veil in a softly lit room"
              width={1600}
              height={2400}
              loading="lazy"
              decoding="async"
              style={{ objectPosition: "50% 42%" }}
            />
          </figure>
        </div>
      </section>

      {/* OPTION 02 — Private Events (Deep Olive Feature) */}
      <section
        id="pathway-events"
        className="section section--olive pathway-band pathway-band--flip pathway-band--dark"
        aria-labelledby="opt-events-title"
      >
        <div className="container pathway-band__grid">
          <div className="pathway-band__copy" data-reveal>
            <span className="pathway-band__num pathway-band__num--light">
              Option 02 · Private Events
            </span>
            <h2 id="opt-events-title" className="display display--lg">
              An Experience <em className="display__italic">Worth Sharing.</em>
            </h2>
            <p className="pathway-band__desc">
              Create a personalized aesthetic gathering for private groups, bridal celebrations and
              special occasions.
            </p>

            <dl className="pathway-meta pathway-meta--dark">
              <div>
                <dt>Experiences</dt>
                <dd>Intimate aesthetic gatherings and bridal celebrations</dd>
              </div>
              <div>
                <dt>To Include</dt>
                <dd>Preferred event date, approximate group size, and event location</dd>
              </div>
              <div>
                <dt>Inquiries</dt>
                <dd>Submitted through the Private Events inquiry page or Let&apos;s Connect</dd>
              </div>
            </dl>

            <div className="pathway-band__actions">
              <Button href={`${ROUTES.events}#inquire`} variant="dark">
                Inquire About a Private Event
              </Button>
              <TextLink href={ROUTES.events} tone="champagne">
                Explore Private Events
              </TextLink>
            </div>
          </div>
          <figure className="pathway-band__media" data-reveal>
            <img
              src="/images/refined/booking-events.jpg"
              alt="A bride surrounded by her bridesmaids during wedding preparations"
              width={1600}
              height={2400}
              loading="lazy"
              decoding="async"
              style={{ objectPosition: "50% 24%" }}
            />
          </figure>
        </div>
      </section>

      {/* OPTION 03 — Virtual Consultations */}
      <section
        id="pathway-virtual"
        className="section section--ivory pathway-band"
        aria-labelledby="opt-virtual-title"
      >
        <div className="container pathway-band__grid">
          <figure className="pathway-band__media" data-reveal>
            <img
              src="/images/refined/booking-virtual.jpg"
              alt="Woman in a camel linen shirt smiling warmly with a ceramic mug during a laptop virtual consultation on a taupe sofa"
              width={1600}
              height={1067}
              loading="lazy"
              decoding="async"
              style={{ objectPosition: "50% 24%" }}
            />
          </figure>
          <div className="pathway-band__copy" data-reveal>
            <span className="pathway-band__num">Option 03 · Virtual Consultations</span>
            <h2 id="opt-virtual-title" className="display display--lg">
              Connect <em className="display__italic">From Anywhere.</em>
            </h2>
            <p className="pathway-band__desc">
              Discuss your aesthetic goals, skincare concerns and hair restoration interests through
              a personalized virtual consultation.
            </p>

            <dl className="pathway-meta">
              <div>
                <dt>Overview</dt>
                <dd>
                  Aesthetic goals, treatment education, skincare, hair restoration, and preparing
                  for an in-clinic visit
                </dd>
              </div>
              <div>
                <dt>Service Areas</dt>
                <dd>Arizona — subject to applicable provider requirements</dd>
              </div>
              <div>
                <dt>Prescriptions</dt>
                <dd>Medical evaluation and authorized prescribing provider approval required</dd>
              </div>
            </dl>

            <div className="pathway-band__actions">
              <Button href={ROUTES.virtual} variant="light">
                Schedule a Virtual Consultation
              </Button>
              <TextLink href={ROUTES.skincare} tone="olive">
                Prescription Skincare
              </TextLink>
            </div>
          </div>
        </div>
      </section>

      {/* 03 — Which Experience Is Right for You? */}
      <section className="section section--champagne book-guide" aria-labelledby="guide-title">
        <div className="container">
          <header className="section-head section-head--split" data-reveal>
            <div>
              <Eyebrow>Need Guidance?</Eyebrow>
              <h2 id="guide-title" className="display display--lg">
                Which experience is <em className="display__italic">right for you?</em>
              </h2>
            </div>
            <p className="section-head__text">
              Three simple starting points to help you choose the consultation or appointment
              setting that fits best.
            </p>
          </header>

          <div className="book-guide__grid" data-reveal>
            <article className="book-guide__item">
              <span className="book-guide__num" aria-hidden="true">01</span>
              <h3 className="display display--sm">
                Looking for individual injectable treatments?
              </h3>
              <p>
                Neurotoxins, dermal fillers, facial balancing, biostimulators, laser, and skin
                health are centered in Scottsdale.
              </p>
              <TextLink href="#pathway-clinic" tone="olive">
                Explore In-Clinic Appointments
              </TextLink>
            </article>

            <article className="book-guide__item">
              <span className="book-guide__num" aria-hidden="true">02</span>
              <h3 className="display display--sm">
                Interested in remote skincare or hair restoration discussions?
              </h3>
              <p>
                Start from home with a personalized conversation covering goals, ingredients, and
                next steps.
              </p>
              <TextLink href={ROUTES.virtual} tone="olive">
                Explore Virtual Consultations
              </TextLink>
            </article>

            <article className="book-guide__item">
              <span className="book-guide__num" aria-hidden="true">03</span>
              <h3 className="display display--sm">
                Planning a private group experience?
              </h3>
              <p>
                Tell Capri about your occasion, guest count, and preferred location in the Valley.
              </p>
              <TextLink href={ROUTES.events} tone="olive">
                Explore Private Events
              </TextLink>
            </article>
          </div>
        </div>
      </section>

      {/* 04 — Frequently Asked Questions */}
      <FaqBlock
        tone="ivory"
        title={
          <>
            Booking <em className="display__italic">questions.</em>
          </>
        }
        intro="Clear, straightforward guidance before you schedule or inquire with Capri."
        faqs={BOOKING_FAQS}
      />

      {/* 05 — Closing CTA */}
      <EditorialCta
        eyebrow="Still Deciding?"
        title={
          <>
            Your journey. Your goals.
            <br />
            <em className="display__italic">Your approach.</em>
          </>
        }
        text="Whether you're exploring aesthetic treatments or looking for a more personalized approach to skin health, the first step is finding the experience that feels right for you."
        image="/images/refined/booking-closing.jpg"
        imageAlt="Expansive view of muted olive Arizona desert mountains and saguaro cacti beneath a pale ivory sky"
        imagePosition="50% 45%"
        primaryHref={ROUTES.connect}
        primaryLabel="Let's Connect"
        secondaryHref={ROUTES.services}
        secondaryLabel="Explore Services"
      />
    </>
  );
}
