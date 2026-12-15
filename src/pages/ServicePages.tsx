import { Button, Eyebrow, TextLink } from "../components/ui";
import { EditorialCta, PhotoBanner, SplitSection } from "../components/inner";
import { AsymHero, DarkHero, DetailList, EditorialCollection, FaqBlock, FullHero, Process, SectionHead, TREATMENT_LINKS, serviceCrumbs } from "../components/service";
import { handleNavClick, ROUTES } from "../lib/router";
import { provider, site } from "../data/site";

/* ================= 01 — SERVICES OVERVIEW ================= */
export function ServicesPage() {
  return (
    <>
      <AsymHero
        eyebrow="Personalized Aesthetic Care"
        title={<>The art of <em className="display__italic">considered refinement.</em></>}
        description="Discover personalized aesthetic treatments, advanced skin health, and concierge experiences designed around your individual features, goals, and lifestyle."
        image="/images/refined/services-hero.jpg"
        imageAlt="Fashion-inspired editorial beauty portrait of a woman in neutral taupe lit by a clean architectural beam of light"
        imagePosition="50% 18%"
        ctaLabel="Explore Treatments"
        ctaHref="#services"
        note="Capri Wagenti, BSN, RN · Scottsdale & Phoenix, Arizona"
      />

      <section className="section section--ivory pathways" aria-labelledby="experiences-title">
        <div className="container">
          <SectionHead id="experiences-title" eyebrow="Two Distinct Experiences"
            title={<>Two experiences, <em className="display__italic">one standard</em> of care.</>}
            text="Visit Capri for individual aesthetic care in Scottsdale or inquire about a private group experience in Scottsdale and Phoenix." />
          <div className="pathways__grid">
            {[
              { n: "01 · In-Clinic · Scottsdale", t: "The Clinic Experience", href: ROUTES.inClinic, img: "/images/refined/services-exp-clinic.jpg", pos: "55% 30%", alt: "Aesthetician performing a gentle facial treatment inside a sunlit warm ivory and terracotta clinic suite", d: "Advanced injectables, facial balancing, regenerative aesthetics, laser treatments, and skin rejuvenation in a professional clinical setting.", cta: "Explore In-Clinic Aesthetics" },
              { n: "02 · Scottsdale & Phoenix", t: "Private Aesthetic Events", href: ROUTES.events, img: "/images/refined/services-exp-concierge.jpg", pos: "50% 44%", alt: "A beauty team prepares a bride and her bridal party", d: "Private gatherings and bridal celebrations, planned around the occasion and each guest's suitability for treatment.", cta: "Explore Private Events" },
            ].map((p) => (
              <article key={p.href} className="pathway" data-reveal>
                <a href={p.href} className="pathway__media" onClick={(e) => handleNavClick(e, p.href)} aria-label={p.cta}>
                  <img src={p.img} alt={p.alt} width={1600} height={1067} loading="lazy" decoding="async" style={{ objectPosition: p.pos }} />
                </a>
                <div className="pathway__body">
                  <span className="pathway__num">{p.n}</span>
                  <h3 className="display display--md">{p.t}</h3><p>{p.d}</p>
                  <div className="pathway__actions"><TextLink href={p.href}>{p.cta}</TextLink></div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="section section--ivory services-index">
        <div className="container">
          <SectionHead eyebrow="Explore Our Services" title={<>Care, considered <em className="display__italic">from every angle.</em></>}
            text="Six pathways to personalized care with an aesthetic nurse injector in Phoenix and Scottsdale — each beginning with an individual assessment of your features and goals." />
          <EditorialCollection layout="six" items={[
            { n: "01", meta: "Scottsdale · In Person", title: "In-Clinic Aesthetics", href: ROUTES.inClinic, image: "/images/refined/services-inclinic.jpg", imagePosition: "50% 35%", alt: "Overhead view of an aesthetician brushing a soothing treatment mask onto a relaxed client's skin in warm neutral tones", desc: "Neurotoxins, dermal fillers, facial balancing, regenerative aesthetics, laser, and advanced skin health." },
            { n: "02", meta: "Valley-Wide · Private", title: "Concierge Aesthetics", href: ROUTES.concierge, image: "/images/refined/services-concierge.jpg", imagePosition: "50% 58%", alt: "Three women talking together at a private gathering", desc: "Explore private group experiences and how to plan a gathering with Capri." },
            { n: "03", meta: "Consultation · Skin", title: "Prescription Skincare", href: ROUTES.skincare, image: "/images/refined/services-skincare.jpg", imagePosition: "50% 50%", alt: "Minimalist amber glass serum dropper bottle resting on a veined marble stone tray with dried botanicals", desc: "Personalized skincare options for acne, pigmentation, texture, and overall skin health." },
            { n: "04", meta: "Women & Men", title: "Hair Restoration", href: ROUTES.hair, image: "/images/phase3/edit-art-7.jpg", imagePosition: "50% 52%", alt: "Editorial portrait of a woman gently brushing glossy dark hair with a wooden comb in warm golden light", desc: "Consultation and treatment pathways for hair thinning and changes in density." },
            { n: "05", meta: "Remote · Arizona", title: "Virtual Consultations", href: ROUTES.virtual, image: "/images/refined/services-virtual.jpg", imagePosition: "60% 48%", alt: "A woman in a cream sweater speaks on a video call and takes notes at home", desc: "Discuss aesthetic goals, skincare, and hair restoration remotely." },
            { n: "06", meta: "Groups · Celebrations", title: "Private Events", href: ROUTES.events, image: "/images/refined/services-events.jpg", imagePosition: "50% 48%", alt: "A bride and her bridesmaids gather in matching satin robes", desc: "Thoughtfully coordinated group appointments and bridal celebrations." },
          ]} />
          <p className="note">Prescription skincare and hair restoration require medical evaluation and authorized prescribing provider approval. Every recommendation follows an individual assessment.</p>
        </div>
      </section>

      <SplitSection id="approach" tone="olive" eyebrow="The Capri Approach"
        title={<>Enhance,<br /><em className="display__italic">never overpower.</em></>}
        image="/images/refined/services-approach.jpg"
        imageAlt="Intimate close-up editorial portrait of two women with diverse skin tones and authentic natural skin texture in soft warm daylight"
        imagePosition="50% 35%"
        imageCaption="Natural features. Individual beauty.">
        <p>Capri Wagenti, BSN, RN is an aesthetic nurse injector whose background spans esthetics, critical care nursing, and specialized education in neurotoxins, dermal fillers, facial balancing, and regenerative aesthetics — alongside ongoing graduate study to become a Family Nurse Practitioner.</p>
        <p>That clinical foundation shapes every recommendation: a careful assessment first, honest education about what's possible, and enhancements that respect your proportions rather than chasing a trend.</p>
        <div className="split-actions"><Button href={ROUTES.meetCapri} variant="dark">Meet Capri</Button></div>
      </SplitSection>

      <EditorialCta eyebrow="Find Your Preferred Experience"
        title={<>Begin where <em className="display__italic">you feel comfortable.</em></>}
        text="In clinic, virtually, or with the people you love — explore the appointment pathways and choose the experience that fits your goals."
        image="/images/refined/services-closing.jpg" imageAlt="Woman smiling warmly during a relaxed laptop conversation at a sunlit wooden table"
        imagePosition="50% 32%"
        primaryLabel="Book With Capri" secondaryHref={ROUTES.virtual} secondaryLabel="Start Virtually" />
    </>
  );
}

/* ================= 02 — IN-CLINIC AESTHETICS ================= */
export function InClinicPage() {
  return (
    <>
      <DarkHero crumbs={serviceCrumbs("In-Clinic Aesthetics")}
        eyebrow="The Clinic Experience · Scottsdale, AZ"
        title={<>Advanced aesthetics.<br /><em className="display__italic">Personalized to you.</em></>}
        description="A considered approach to cosmetic injectables in Scottsdale, facial balancing, skin rejuvenation, and advanced aesthetic treatments with an aesthetic nurse injector."
        image="/images/refined/inclinic-hero.jpg"
        imageAlt="Aesthetic practitioner in espresso scrubs holding a tablet during a sunlit one-on-one consultation with a client"
        imagePosition="50% 58%"
        ctaLabel="Book With Capri, RN In Clinic" secondary={{ label: "Explore Treatments", href: "#treatments" }} />

      <SplitSection id="philosophy" eyebrow="Personalized Treatment Philosophy"
        title={<>Assessment before <em className="display__italic">any recommendation.</em></>}
        image="/images/phase1/clinical-gloves.jpg"
        imageAlt="Practitioner in black medical gloves dispensing a sleek dark-brown clinical formulation during a facial treatment"
        imagePosition="50% 45%"
        imageCaption="A professional clinical setting in Scottsdale.">
        <p>No two faces move, age, or hold light in quite the same way. That's why every in-clinic journey begins with an individual assessment — your facial proportions and harmony, skin quality, medical history, and what you'd genuinely like to change.</p>
        <DetailList numbered={false} items={[
          { title: "Individual assessment", text: "Features, movement, and goals understood before any product is discussed." },
          { title: "Facial proportions & harmony", text: "Treatments considered in relation to the whole face, never in isolation." },
          { title: "Natural-looking enhancements", text: "Restraint as a principle — refreshed and recognizable, never rewritten." },
          { title: "Patient education", text: "Clear explanations of options, suitability, risks, and aftercare." },
          { title: "Appropriate planning", text: "Sequenced, realistic plans that may mean doing less, or waiting." },
        ]} />
      </SplitSection>

      <section id="treatments" className="section section--ivory">
        <div className="container">
          <SectionHead eyebrow="Clinical Treatment Collection" title={<>The treatment <em className="display__italic">collection.</em></>}
            text="Five core categories of cosmetic injectables and skin rejuvenation in Scottsdale. Each page explains what the treatment is, who it may suit, and what to expect." />
          <EditorialCollection layout="five" items={TREATMENT_LINKS.map((t, i) => ({
            n: String(i + 1).padStart(2, "0"), title: t.label, desc: t.desc, image: t.image, alt: t.alt, href: t.href, imagePosition: t.imagePosition,
            meta: ["Wrinkle Relaxation", "Facial Balancing", "Collagen & Regeneration", "Laser · IPL · RF", "Skin Quality"][i],
          }))} />
          <p className="note">Every treatment begins with individual assessment. Suitability, timing, and provider approval are confirmed in consultation, and your plan may recommend a different treatment — or waiting — when that serves you better.</p>
        </div>
      </section>

      <Process tone="champagne" eyebrow="Your Clinical Experience"
        title={<>Considered, from <em className="display__italic">first conversation.</em></>}
        steps={[
          { title: "Consultation and Assessment", text: "We discuss your goals and medical history, then assess your features, skin, and facial movement together." },
          { title: "Personalized Treatment Planning", text: "You receive honest recommendations — including when a treatment isn't right for you, or isn't right yet." },
          { title: "Your Treatment Experience", text: "Care delivered in an appropriate clinical setting, with comfort, precision, and clear aftercare guidance." },
          { title: "Follow-Up and Ongoing Care", text: "Review, refinement where appropriate, and a longer-term plan for skin health and graceful aging." },
        ]}
        note="Recovery and visible change vary by treatment and by person, so timelines are discussed individually rather than promised here." />

      <section className="clinic-location" aria-labelledby="clinic-title">
        <img className="clinic-location__img" src="/images/refined/inclinic-location.jpg" alt="Serene, light-filled aesthetic treatment suite with crisp ivory linens and muted sage tones" width={1600} height={1067} loading="lazy" decoding="async" style={{ objectPosition: "40% 42%" }} />
        <div className="clinic-location__shade" aria-hidden="true" />
        <div className="container clinic-location__inner">
          <div className="clinic-location__panel" data-reveal>
            <Eyebrow tone="champagne">Clinical Location · Scottsdale</Eyebrow>
            <h2 id="clinic-title" className="display display--lg">In-clinic care<br /><em className="display__italic">in Scottsdale.</em></h2>
            <p>Individual appointments take place in a professional clinical setting in Scottsdale, with the full treatment collection close at hand and appropriate clinical oversight where it applies. Your confirmation includes everything you need for a comfortable visit.</p>
            <dl className="clinic-location__meta">
              <div><dt>Provider</dt><dd>{provider.name}, {provider.credentials}</dd></div>
              <div><dt>Area</dt><dd>Scottsdale, Arizona</dd></div>
              <div><dt>Visit</dt><dd>Consultation, personalized planning, treatment, and follow-up</dd></div>
            </dl>
            <div className="hero-actions"><Button href={ROUTES.booking} variant="dark">Book With Capri, RN In Clinic</Button></div>
          </div>
        </div>
      </section>

      <FaqBlock faqs={[
        { q: "Do I need a consultation before treatment?", a: "Yes — in some form, always. A consultation lets Capri assess your features, review your medical history, and confirm that a treatment is appropriate before anything is planned." },
        { q: "Which treatment is right for me?", a: "That depends on what you'd like to address. Expression lines, volume, skin texture, and pigmentation each respond to different approaches, which is why planning starts with assessment rather than a product." },
        { q: "How do I choose among the five treatment categories?", a: "You don't have to. Share what you'd like to address, and Capri will assess which category — or combination — genuinely fits your features, skin, and timeline." },
        { q: "Where do individual injectable appointments take place?", a: "Primarily in an appropriate clinical setting in Scottsdale. Concierge experiences focus on private groups and virtual consultations." },
        { q: "How much do treatments cost?", a: "Costs depend on your individualized plan and the services recommended. Pricing isn't listed here because it would rarely reflect an actual plan — it's discussed during your inquiry and consultation." },
        { q: "Who provides the treatment?", a: "Capri Wagenti, BSN, RN, a registered nurse and Family Nurse Practitioner student, working with appropriate clinical oversight where applicable." },
      ]} />

      <EditorialCta title={<>Your aesthetic journey <em className="display__italic">begins here.</em></>}
        text="Personalized aesthetic treatments in Scottsdale, planned around your features — never a template."
        image="/images/refined/inclinic-closing.jpg" imageAlt="Minimalist aesthetic clinic suite with warm wood flooring, crisp ivory treatment table, and soft ambient light"
        imagePosition="50% 55%"
        primaryLabel="Book With Capri" secondaryHref={ROUTES.meetCapri} secondaryLabel="Meet Capri" />
    </>
  );
}

/* ================= 03 — CONCIERGE AESTHETICS ================= */
export function ConciergePage() {
  const services = [
    { t: "Private Aesthetic Events", d: "Thoughtfully coordinated group appointments, bridal celebrations, and gatherings across the Valley.", href: ROUTES.events, cta: "Explore Private Events" },
    { t: "Virtual Consultations", d: "Discuss skincare, hair concerns, or aesthetic goals in a remote conversation and plan the next step.", href: ROUTES.virtual, cta: "Explore Virtual Consultations" },
  ];
  return (
    <>
      <FullHero crumbs={serviceCrumbs("Concierge Aesthetics")}
        eyebrow="Concierge Aesthetics"
        title={<>Aesthetic experiences <em className="display__italic">for private groups.</em></>}
        description="Explore bridal celebrations and intimate aesthetic gatherings in Scottsdale and Phoenix."
        image="/images/refined/concierge-hero.jpg"
        imageAlt="An intimate event table set with ivory linens, crystal glassware, and white flowers"
        imagePosition="65% 38%"
        ctaLabel="Explore Private Events" ctaHref={ROUTES.events} />

      <SplitSection id="lifestyle" eyebrow="Care That Fits Your Lifestyle"
        title={<>Convenience, without <em className="display__italic">compromise.</em></>}
        image="/images/refined/concierge-lifestyle.jpg"
        imageAlt="A woman meets with a clinician in a light, neutral consultation room"
        imagePosition="55% 40%">
        <p>Capri plans each private event around the occasion, the setting, and the guests interested in treatment.</p>
        <p><strong>Individual appointments.</strong> Individual injectable appointments take place in the clinical setting in Scottsdale, where the full treatment collection is close at hand.</p>
        <p><strong>Private group events.</strong> Gatherings are the heart of the concierge model: a small group, a considered setting, and individual assessment for every guest who chooses treatment.</p>
        <div className="split-actions"><TextLink href={ROUTES.inClinic}>Prefer the clinic? Explore In-Clinic Aesthetics</TextLink></div>
      </SplitSection>

      <section id="concierge-services" className="section section--ivory">
        <div className="container">
          <SectionHead eyebrow="Next Steps" title={<>Plan a gathering <em className="display__italic">or a consultation.</em></>} />
          <div className="service-index" data-reveal>
            {services.map((s, i) => (
              <article key={s.t} className="service-index__row">
                <span className="service-index__num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="display display--md">{s.t}</h3>
                <div><p>{s.d}</p><TextLink href={s.href}>{s.cta}</TextLink></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <PhotoBanner eyebrow="Private Experiences"
        title={<>Beautiful moments, <em className="display__italic">shared together.</em></>}
        text="Bridal celebrations, intimate group appointments, and private beauty experiences — coordinated around your gathering in Scottsdale and Phoenix."
        image="/images/refined/concierge-events.jpg"
        imageAlt="Black-and-white photograph of friends helping a bride get ready"
        imagePosition="55% 48%"
        ctaHref={ROUTES.events} ctaLabel="Explore Private Events" />

      <SplitSection id="areas" flip eyebrow="Service Areas"
        title={<>Scottsdale. Phoenix. <em className="display__italic">The Valley.</em></>}
        image="/images/locations/arizona-superstition.jpg"
        imageAlt="Sunlit hillside in Arizona's Superstition Mountains dotted with saguaro cacti and muted olive desert flora">
        <p>Capri cares for patients across Scottsdale and Phoenix, with private events and virtual consultations extending through the Greater Phoenix Metropolitan Area.</p>
        <DetailList numbered={false} items={site.locations.map((l) => ({ title: l, text: l.startsWith("Scottsdale") ? "In-clinic care and private experiences." : l.startsWith("Phoenix,") ? "Private events, concierge experiences, and virtual care." : "Private events and virtual consultations across the Valley." }))} />
      </SplitSection>

      <FaqBlock tone="champagne" faqs={[
        { q: "What can I inquire about?", a: "Capri welcomes inquiries about small private gatherings and bridal celebrations in Scottsdale and Phoenix. Virtual consultations are available separately for individual guidance." },
        { q: "Can I book an individual injectable appointment at home?", a: "Individual injectable appointments take place in the clinic in Scottsdale. Concierge care centers on private group experiences and virtual consultations, where assessment and setting can be arranged thoughtfully." },
        { q: "How do private group events work?", a: "You share your date, location, and group size; Capri discusses requirements with you; and every guest who wants treatment receives an individual suitability assessment." },
        { q: "Is everyone at an event suitable for treatment?", a: "Not necessarily, and that's expected. Suitability is personal, so a guest may be advised to wait or to visit the clinic instead." },
        { q: "Do I need a consultation first?", a: "For most pathways, yes. A virtual consultation is often the easiest place to start." },
      ]} />

      <EditorialCta title={<>Start planning <em className="display__italic">your gathering.</em></>}
        text="Share your preferred date, group size, and location to begin the conversation."
        image="/images/refined/concierge-closing.jpg" imageAlt="Two women in soft neutral blazers share a light moment at an intimate gathering"
        imagePosition="50% 55%"
        primaryHref={`${ROUTES.events}#inquire`} primaryLabel="Inquire About a Private Event" secondaryHref={ROUTES.inClinic} secondaryLabel="Explore In-Clinic Aesthetics" />
    </>
  );
}
