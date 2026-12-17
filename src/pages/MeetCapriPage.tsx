import { Eyebrow, TextLink } from "../components/ui";
import { CredentialLayout, EditorialCta, InnerHero, PathwayLinks } from "../components/inner";
import { ROUTES } from "../lib/router";
import { provider, site } from "../data/site";

const trainingCertificates = [
  {
    title: "Hyaluronic Acid Fillers",
    date: "2026-07-11",
    label: "July 11, 2026",
    file: "hyaluronic-acid-fillers",
    pdf: "INTERNATIONAL.pdf",
  },
  {
    title: "Cosmetic Neuromodulators",
    date: "2026-07-11",
    label: "July 11, 2026",
    file: "cosmetic-neuromodulators",
    pdf: "cosmetic-neuromodulators.pdf",
  },
  {
    title: "Hyaluronic Acid Fillers – Cannula Training",
    date: "2026-07-12",
    label: "July 12, 2026",
    file: "hyaluronic-acid-fillers-cannula",
    pdf: "hyaluronic-acid-fillers-cannula.pdf",
  },
];

/**
 * Meet Capri — dedicated personal brand page (/meet-capri)
 * Seven editorial sections: hero · journey · credentials ·
 * philosophy · approach · journey pathways · closing CTA.
 */
export function MeetCapriPage() {
  return (
    <>
      {/* 01 — Inner page hero */}
      <InnerHero
        eyebrow="The Person Behind The Artistry"
        title={
          <>
            Meet <em className="display__italic">Capri.</em>
          </>
        }
        subtitle={`${provider.name}, ${provider.credentials}`}
        description="Aesthetic Nurse Injector | Esthetics Background | Family Nurse Practitioner Student"
        image={provider.portrait ?? "/images/provider/capri-wagenti-portrait.webp"}
        imageAlt={provider.portraitAlt}
        imageCaption={`${provider.name}, ${provider.credentials} — Scottsdale & Phoenix, Arizona`}
        primaryHref={ROUTES.booking}
        primaryLabel="Book With Capri"
        secondaryHref="#journey"
        secondaryLabel="Explore My Approach"
      />
      <p className="inner-hero__intro container" data-reveal>
        Combining clinical expertise with an artistic eye, I believe aesthetic care should honor
        your natural features, preserve individuality, and help you feel confident in your own skin.
      </p>

      {/* 02 — My Journey */}
      <section id="journey" className="section section--ivory journey" aria-labelledby="journey-title">
        <div className="container journey__grid">
          <figure className="journey__figure" data-reveal>
            <div className="journey__frame">
              <img
                src="/images/phase3/edit-art-8.jpg"
                alt="Aesthetic clinician focused on a facial skin assessment in a serene, warm ivory treatment studio"
                width={1400}
                height={2100}
                loading="lazy"
                decoding="async"
                style={{ objectPosition: "50% 72%" }}
              />
            </div>
            <figcaption className="journey__caption">
              A foundation in esthetics, critical care, and aesthetic medicine.
            </figcaption>
          </figure>
          <div className="journey__copy" data-reveal>
            <Eyebrow>From Esthetics To Aesthetic Medicine</Eyebrow>
            <h2 id="journey-title" className="display display--lg journey__title">
              A passion for beauty.
              <br />
              <em className="display__italic">A foundation in science.</em>
            </h2>
            <div className="journey__body">
              <p>
                My passion for aesthetics began in 2016 through my education and experience in
                esthetics, where I developed a deep appreciation for skin health, facial anatomy,
                and the science behind beauty.
              </p>
              <p>
                My journey into medicine led me to earn my Bachelor of Science in Nursing and spend
                several years working in critical care and travel nursing across the United States.
                My experience in intensive care strengthened my clinical judgment, attention to
                detail, and commitment to patient safety.
              </p>
              <p>
                Today, I bring that same clinical foundation into aesthetic medicine, combining
                medical knowledge with artistry to create thoughtful, individualized treatment
                experiences.
              </p>
              <p>
                I have pursued specialized education in neurotoxins, dermal fillers, facial
                balancing, regenerative aesthetics, and skin rejuvenation, and I remain committed
                to advancing my knowledge through continuing education and my graduate studies to
                become a Family Nurse Practitioner.
              </p>
            </div>
            <blockquote className="pullquote journey__quote">
              <p>“{site.philosophy}”</p>
            </blockquote>
          </div>
        </div>
      </section>

      {/* 03 — Education, Credentials & Professional Training */}
      <CredentialLayout
        id="credentials"
        eyebrow="A Commitment To Continuous Learning"
        title={
          <>
            Education, expertise
            <br />
            <em className="display__italic">&amp; ongoing excellence.</em>
          </>
        }
        intro="A nursing and esthetics foundation, strengthened by specialized aesthetic education and graduate study — presented with the transparency the profession deserves."
        groups={[
          {
            heading: "Academic Education",
            items: [
              "Bachelor of Science in Nursing (BSN)",
              "Family Nurse Practitioner studies — currently ongoing",
            ],
          },
          {
            heading: "Professional Background",
            items: [
              "Registered Nurse (RN)",
              "Critical care nursing experience",
              "Travel nursing experience across the United States",
              "Education and experience in esthetics beginning in 2016",
            ],
          },
          {
            heading: "Specialized Aesthetic Education",
            items: [
              "Neurotoxins",
              "Dermal fillers",
              "Facial balancing",
              "Regenerative aesthetics",
              "Skin rejuvenation",
            ],
          },
        ]}
        note="Education continues beyond this page: Capri pursues ongoing aesthetic training alongside her graduate studies, and she is always glad to discuss her background and qualifications in consultation."
      >
        <section className="training-certificates" aria-labelledby="training-certificates-title">
          <header className="training-certificates__header">
            <h3 id="training-certificates-title" className="display display--md">
              Completed professional training
            </h3>
            <p>
              International Institute of Aesthetic Medicine
              <br />
              Philadelphia, Pennsylvania
            </p>
          </header>
          <ul className="training-certificates__list">
            {trainingCertificates.map(({ title, date, label, file, pdf }) => {
              const imagePath = `/images/Certificates/${file}`;
              return (
                <li className="training-certificates__course" key={file}>
                  <a
                    className="training-certificates__link"
                    href={`/images/Certificates/${pdf}`}
                    target="_blank"
                    rel="noopener"
                    aria-label={`View ${title} certificate PDF (opens in a new tab)`}
                    aria-describedby={`training-date-${file}`}
                  >
                    <span className="training-certificates__frame">
                      <img src={`${imagePath}-preview.jpg`} alt="" loading="lazy" decoding="async" />
                    </span>
                    <h4>{title}</h4>
                    <time id={`training-date-${file}`} dateTime={date}>{label}</time>
                    <span className="training-certificates__view">View certificate <span aria-hidden="true">↗</span></span>
                  </a>
                </li>
              );
            })}
          </ul>
        </section>
      </CredentialLayout>

      {/* 04 — My Philosophy */}
      <section id="philosophy" className="section section--olive philosophy" aria-labelledby="philosophy-title">
        <div className="container philosophy__grid">
          <div className="philosophy__copy" data-reveal>
            <Eyebrow tone="champagne">My Philosophy</Eyebrow>
            <h2 id="philosophy-title" className="display display--xl philosophy__title">
              Enhance,
              <br />
              <em className="display__italic">never overpower.</em>
            </h2>
            <blockquote className="philosophy__quote">
              <p>
                I believe the most beautiful results honor your natural features, preserve
                individuality, and help you feel confident in your own skin.
              </p>
            </blockquote>
            <p className="philosophy__text">
              Aesthetics is more than appearance — it is an investment in yourself.
            </p>
            <p className="philosophy__text">
              My approach focuses on personalized treatment planning, thoughtful assessment,
              patient education, and natural-looking enhancements.
            </p>
          </div>
          <figure className="philosophy__figure" data-reveal>
            <img
              src="/images/phase1/editorial-natural-skin.jpg"
              alt="Intimate editorial beauty portrait highlighting natural skin texture and warm directional light"
              width={1200}
              height={1800}
              loading="lazy"
              decoding="async"
              style={{ objectPosition: "50% 45%" }}
            />
            <figcaption className="philosophy__caption">Natural features. Individual beauty.</figcaption>
          </figure>
        </div>
      </section>

      {/* 05 — The Art of Aesthetics. The Science of Care. */}
      <section id="approach" className="section section--ivory approach" aria-labelledby="approach-title">
        <div className="container approach__grid">
          <figure className="approach__figure" data-reveal>
            <div className="approach__frame">
              <img
                src="/images/refined/meet-approach.jpg"
                alt="Precision close-up of an aesthetic practitioner wearing black medical gloves administering a delicate cosmetic injection"
                width={1600}
                height={2399}
                loading="lazy"
                decoding="async"
                style={{ objectPosition: "50% 48%" }}
              />
            </div>
            <figcaption className="approach__caption">Precision, professionalism, and care.</figcaption>
          </figure>
          <div className="approach__copy" data-reveal>
            <Eyebrow>The Art of Aesthetics. The Science of Care.</Eyebrow>
            <h2 id="approach-title" className="display display--lg approach__title">
              Thoughtful care,
              <br />
              <em className="display__italic">considered in every detail.</em>
            </h2>
            <ol className="approach__list">
              <li>
                <h3>Personalized Care</h3>
                <p>Every treatment journey begins with understanding your individual features, concerns, and goals.</p>
              </li>
              <li>
                <h3>Clinical Knowledge</h3>
                <p>An approach informed by nursing experience, specialized aesthetic education, and continuous professional development.</p>
              </li>
              <li>
                <h3>Natural-Looking Enhancements</h3>
                <p>Thoughtfully considered treatments that respect facial balance and individuality.</p>
              </li>
              <li>
                <h3>Patient Education</h3>
                <p>Helping individuals make informed decisions about their aesthetic and skin health journeys.</p>
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* 06 — A Personal Approach to Your Aesthetic Journey */}
      <section id="journey-pathways" className="section section--champagne journey-pathways" aria-labelledby="journey-pathways-title">
        <div className="container">
          <div className="journey-pathways__grid">
            <div className="journey-pathways__copy" data-reveal>
              <Eyebrow>A Personal Approach To Your Aesthetic Journey</Eyebrow>
              <h2 id="journey-pathways-title" className="display display--lg">
                Your beauty.
                <br />
                <em className="display__italic">Your individuality.</em>
              </h2>
              <p>
                Through in-clinic aesthetic treatments, concierge experiences, and virtual
                consultations, my goal is to make personalized aesthetic care an approachable,
                empowering, and elevated experience — for women and men alike.
              </p>
              <PathwayLinks
                links={[
                  { label: "Explore In-Clinic Aesthetics", href: ROUTES.inClinic, desc: "Scottsdale · Individual appointments" },
                  { label: "Explore Concierge Aesthetics", href: ROUTES.concierge, desc: "Scottsdale & Phoenix · Private & virtual" },
                ]}
              />
              <p className="journey-pathways__disclosure">
                Capri Wagenti, BSN, RN, is a registered nurse. Prescription treatments require
                appropriate medical evaluation and authorized prescribing provider approval.
              </p>
              <TextLink href={site.instagram.url} external arrow="↗">
                {site.instagram.handle}
              </TextLink>
            </div>
            <figure className="journey-pathways__figure" data-reveal>
              <img
                src="/images/refined/meet-inclusive.jpg"
                alt="Warm editorial studio portrait of a woman and a man with diverse skin tones smiling against a taupe backdrop"
                width={1600}
                height={1067}
                loading="lazy"
                decoding="async"
                style={{ objectPosition: "50% 18%" }}
              />
              <figcaption className="journey-pathways__caption">
                Inclusive aesthetics — every face, every skin tone, every story.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 07 — Closing CTA */}
      <EditorialCta
        eyebrow="Begin Your Journey"
        title={
          <>
            Let&apos;s begin your
            <br />
            <em className="display__italic">aesthetic journey.</em>
          </>
        }
        text="I look forward to being part of your aesthetic journey and helping you discover an approach that feels authentically you."
        image="/images/refined/meet-closing.jpg"
        imageAlt="Fashion-inspired editorial portrait of a woman in a black turtleneck with luminous natural skin against a dark neutral backdrop"
        imagePosition="50% 18%"
        primaryHref={ROUTES.booking}
        primaryLabel="Book With Capri"
        secondaryHref={ROUTES.connect}
        secondaryLabel="Let's Connect"
      />
    </>
  );
}
