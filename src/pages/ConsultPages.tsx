import type { FormEvent } from "react";
import { Button, Eyebrow, TextLink } from "../components/ui";
import { EditorialCta, PhotoBanner, SplitSection } from "../components/inner";
import { DarkHero, DetailList, FaqBlock, FullHero, IvoryHero, Process, SectionHead, serviceCrumbs } from "../components/service";
import { ROUTES } from "../lib/router";

/* ================= 04 — PRESCRIPTION SKINCARE ================= */
export function SkincarePage() {
  return (
    <>
      <IvoryHero crumbs={serviceCrumbs("Prescription Skincare")}
        eyebrow="Personalized Skin Health"
        title={<>Skincare, <em className="display__italic">considered differently.</em></>}
        description="Explore personalized skincare options designed around your individual skin concerns, goals, and lifestyle, with appropriate medical evaluation and prescribing provider approval."
        image="/images/phase2/skincare-stone2.jpg"
        imageAlt="Serum bottle on natural stone in warm shadow and light, not a recommended product"
        imagePosition="50% 80%"
        ctaLabel="Explore Skincare Consultations" ctaHref="#how"
        meta={["Scottsdale & Phoenix", "Virtual Consultations Available", "Medical Evaluation Required"]} />

      <SplitSection id="concerns" eyebrow="Your Skin, Your Needs"
        title={<>Concerns worth <em className="display__italic">a closer look.</em></>}
        image="/images/refined/rx-concerns.jpg"
        imageAlt="Close-up natural-light portrait showing authentic skin texture and warm sunlight across the cheek"
        imagePosition="45% 40%">
        <p>Over-the-counter routines can do a great deal — until they can't. Prescription skincare in Arizona becomes relevant when a concern needs ingredients, strengths, or supervision that a shelf can't offer.</p>
        <DetailList numbered={false} items={[
          { title: "Acne", text: "Persistent breakouts that haven't responded to a well-built routine." },
          { title: "Fine lines", text: "Early lines and loss of firmness addressed through skin quality." },
          { title: "Pigmentation & melasma", text: "Uneven tone that needs a gradual, supervised approach." },
          { title: "Uneven texture", text: "Roughness, congestion, and visible pores." },
          { title: "Overall skin health", text: "A coherent routine instead of an accumulating shelf." },
        ]} />
      </SplitSection>

      <SplitSection id="approach" flip tone="champagne" eyebrow="A Personalized Approach"
        title={<>Your skin, assessed — <em className="display__italic">not assumed.</em></>}
        image="/images/refined/rx-approach.jpg"
        imageAlt="Woman examining her reflection in a round tabletop mirror beside a minimalist amber glass serum bottle"
        imagePosition="48% 35%">
        <p>Generalized routines are written for an average person who doesn't exist. A consultation looks at your actual skin, history, sensitivities, current products, and how much routine you'll realistically keep.</p>
        <p>Sometimes the honest recommendation is prescription treatment. Sometimes it's simplifying what you already own, an in-clinic treatment, or patience. Prescription skincare isn't appropriate for everyone, and Capri will say so when it isn't.</p>
        <div className="split-actions"><TextLink href={ROUTES.virtual}>Start with a virtual consultation</TextLink></div>
      </SplitSection>

      <Process id="how" eyebrow="How It Works" title={<>Four considered <em className="display__italic">steps.</em></>}
        steps={[
          { title: "Discuss Your Skin Concerns", text: "Your goals, history, current routine, and what has or hasn't worked for you." },
          { title: "Medical Evaluation", text: "An appropriate evaluation determines whether prescription treatment is suitable." },
          { title: "Personalized Recommendations", text: "A plan built around your skin, with clear guidance on use and what to expect." },
          { title: "Ongoing Skin Health Support", text: "Skin changes slowly; check-ins let the plan adapt rather than stall." },
        ]} />

      <section className="section section--olive">
        <div className="container">
          <div className="ingredients" data-reveal>
            <div>
              <Eyebrow tone="champagne">Thoughtfully Selected Ingredients</Eyebrow>
              <h2 className="display display--lg">Education before<br /><em className="display__italic">prescription.</em></h2>
            </div>
            <div className="ingredients__body">
              <p>Prescription skincare may draw on well-studied ingredient families — retinoids for cell turnover, agents that calm acne, and brightening ingredients for pigmentation — chosen for a specific concern rather than a trend.</p>
              <p>Which options are available to you, and at what strength, depends entirely on your evaluation. This page doesn't list formulations or recommend products, because that decision belongs in your consultation.</p>
            </div>
          </div>
        </div>
      </section>

      <FaqBlock intro="Prescription treatments require evaluation and approval by an authorized prescribing provider. Capri Wagenti, BSN, RN, is a registered nurse and does not independently prescribe medications."
        faqs={[
          { q: "Can Capri prescribe my skincare?", a: "No. Capri is a registered nurse and Family Nurse Practitioner student, not an independent prescribing practitioner. Prescription treatments require medical evaluation and approval from an authorized prescribing provider." },
          { q: "Do I need an in-person visit?", a: "Many skincare conversations begin virtually, subject to applicable service areas and provider requirements. You'll be guided to in-person care when that's more appropriate." },
          { q: "Will prescription skincare definitely suit me?", a: "Not always. Pregnancy, medications, sensitivities, and your skin's current condition all matter, which is precisely why evaluation comes first." },
          { q: "How soon will my skin change?", a: "Gradually. Most skin plans need consistent use over weeks to months, and early irritation is common with some ingredients — your plan includes guidance for that." },
          { q: "How does this relate to in-clinic skin treatments?", a: "They often complement each other: professional treatments address what's visible now, while a routine maintains and improves skin quality between visits." },
        ]} />

      <EditorialCta title={<>Healthier skin, <em className="display__italic">thoughtfully planned.</em></>}
        text="Begin with a consultation about your skin — not a product recommendation."
        image="/images/refined/rx-closing.jpg" imageAlt="Pair of dark obsidian glass skincare flasks styled on muted natural stone in moody lighting"
        imagePosition="50% 48%"
        primaryLabel="Schedule a Skincare Consultation" secondaryHref={ROUTES.skinHealth} secondaryLabel="Advanced Skin Health" />
    </>
  );
}

/* ================= 05 — HAIR RESTORATION ================= */
export function HairPage() {
  return (
    <>
      <DarkHero crumbs={serviceCrumbs("Hair Restoration")}
        eyebrow="Personalized Hair Health"
        title={<>Confidence, <em className="display__italic">from the roots.</em></>}
        description="Personalized hair restoration consultations in Scottsdale and Phoenix for men and women experiencing hair thinning or hair loss."
        image="/images/phase2/hair-natural.jpg"
        imageAlt="Studio portrait celebrating natural hair and individual features"
        ctaLabel="Explore Hair Restoration" ctaHref="#understanding"
        note="No transformations promised — an honest conversation first." />

      <SplitSection id="understanding" eyebrow="Understanding Your Hair Health"
        title={<>Every story of hair loss <em className="display__italic">is different.</em></>}
        image="/images/refined/hair-concerns.jpg"
        imageAlt="Close-up of a precision glass dropper applying scalp serum directly to the roots against a muted sage backdrop"
        imagePosition="50% 45%">
        <p>Hair thinning in Scottsdale and Phoenix rarely has a single cause. Genetics, hormones, stress, nutrition, medications, and scalp health can all play a part — which is why this page won't diagnose you, and why evaluation matters more than any product.</p>
        <DetailList numbered={false} items={[
          { title: "Hair thinning", text: "A gradual reduction in fullness, often noticed in photographs first." },
          { title: "Changes in density", text: "A widening part, a changing hairline, or more scalp visible." },
          { title: "Hair shedding", text: "More hair in the brush or shower than feels normal for you." },
          { title: "Your restoration goals", text: "What you'd like to maintain, improve, or simply understand." },
        ]} />
      </SplitSection>

      <SplitSection id="pathways" flip tone="champagne" eyebrow="Personalized Treatment Pathways"
        title={<>Options, explained <em className="display__italic">honestly.</em></>}
        image="/images/refined/hair-pathways.jpg"
        imageAlt="Editorial side profile of a man with wavy dark hair in a warm espresso shirt against a taupe studio backdrop"
        imagePosition="68% 25%">
        <p>Depending on your evaluation, pathways may include medically evaluated treatment options, scalp and hair care guidance, or referral when something needs a different specialist's attention.</p>
        <p>Medication decisions belong in your evaluation, not on a webpage. What's appropriate — if anything is — depends on your medical history and an authorized prescribing provider's approval.</p>
        <p>Hair restoration is slow work. Anyone promising a dramatic transformation in weeks isn't describing how hair actually grows.</p>
      </SplitSection>

      <PhotoBanner eyebrow="Designed For Women And Men"
        title={<>Hair health has <em className="display__italic">no gender.</em></>}
        text="Women and men experience thinning differently, and they're often offered very different quality of advice. Here, both receive the same careful assessment and honest education."
        image="/images/refined/hair-inclusive.jpg"
        imageAlt="Editorial studio portrait of a man and a woman wearing crisp ivory and cream shirts together against a soft neutral backdrop"
        imagePosition="50% 18%"
        ctaHref={ROUTES.virtual} ctaLabel="Start With a Virtual Consultation" />

      <Process eyebrow="Your Consultation Journey" title={<>A calmer way <em className="display__italic">to begin.</em></>}
        steps={[
          { title: "Discuss Your Concerns", text: "When you noticed changes, what you've tried, and what concerns you most." },
          { title: "Appropriate Medical Evaluation", text: "Your history and presentation reviewed, with referral if something needs investigation." },
          { title: "Personalized Recommendations", text: "Realistic options and timelines, including when treatment isn't advisable." },
          { title: "Ongoing Support", text: "Hair grows slowly, so follow-up is where plans are adjusted and progress judged fairly." },
        ]} />

      <FaqBlock tone="champagne" faqs={[
        { q: "Can a hair consultation happen virtually?", a: "Often, yes — many conversations begin virtually, subject to applicable service areas and provider requirements." },
        { q: "Am I eligible for treatment?", a: "That can only be determined through evaluation. Cause, pattern, medical history, and medications all influence what's appropriate." },
        { q: "Which medications might be discussed?", a: "Medication choices are made through medical evaluation, based on the pattern and possible cause of thinning. Any prescription requires authorized prescribing provider approval, and Capri does not independently prescribe." },
        { q: "How long before I'd see anything?", a: "Hair cycles are measured in months, not weeks. Your consultation will set expectations that reflect that reality." },
        { q: "Is this only for men?", a: "Not at all. Hair thinning affects women frequently and is often under-addressed; the consultation is designed for both." },
      ]} />

      <EditorialCta title={<>Start with <em className="display__italic">understanding.</em></>}
        text="A private, unhurried conversation about your hair — and what's realistically possible."
        image="/images/refined/hair-closing.jpg" imageAlt="Close-up of healthy, sunlit hair styled in a sleek bun against deep warm shadow"
        imagePosition="50% 42%"
        primaryLabel="Schedule a Hair Restoration Consultation" secondaryHref={ROUTES.virtual} secondaryLabel="Virtual Consultations" />
    </>
  );
}

/* ================= 06 — VIRTUAL CONSULTATIONS ================= */
export function VirtualPage() {
  return (
    <>
      <IvoryHero crumbs={serviceCrumbs("Virtual Consultations")}
        eyebrow="Personalized Care, Wherever You Are"
        title={<>A conversation can <em className="display__italic">change everything.</em></>}
        description="Discuss your aesthetic goals, skincare concerns, and hair restoration interests through a personalized virtual consultation."
        image="/images/refined/virtual-hero.jpg"
        imageAlt="Woman smiling warmly during a laptop video consultation at a wooden desk framed by dark olive foliage"
        imagePosition="50% 25%"
        ctaLabel="Schedule a Virtual Consultation"
        meta={["Remote · Arizona", "Skincare & Hair", "Treatment Education"]} />

      <section className="section section--ivory">
        <div className="container">
          <SectionHead eyebrow="What We Can Discuss" title={<>Bring your <em className="display__italic">questions.</em></>}
            text="A virtual consultation is often the most efficient first step — you'll leave knowing your options, rather than guessing from a treatment menu." />
          <DetailList items={[
            { title: "Aesthetic goals", text: "What you'd like to refresh or refine, and what you'd rather leave alone." },
            { title: "Treatment education", text: "How neurotoxins, fillers, regenerative treatments, and laser actually differ." },
            { title: "Personalized skincare", text: "Your routine, your concerns, and whether prescription skincare is worth evaluating." },
            { title: "Hair restoration interests", text: "Thinning, shedding, and the realistic pathways for women and men." },
            { title: "Planning your next step", text: "Discuss your goals and whether to arrange an in-clinic assessment." },
            { title: "Preparing for an in-clinic visit", text: "What to expect, how to prepare, and what aftercare involves." },
          ]} />
        </div>
      </section>

      <Process tone="champagne" eyebrow="How It Works" title={<>Simple, personal, <em className="display__italic">unhurried.</em></>}
        steps={[
          { title: "Choose a Consultation", text: "Select the conversation that fits — skincare, hair, or general aesthetic goals." },
          { title: "Discuss Your Goals", text: "A private conversation about your features, history, and priorities." },
          { title: "Explore Appropriate Options", text: "Honest education about what may help, what won't, and what needs in-person assessment." },
          { title: "Plan Your Next Steps", text: "A clear path forward, whether that's a routine, a clinic visit, or simply waiting." },
        ]}
        note="Not every concern can be evaluated or treated virtually. When in-person assessment is the safer answer, Capri will tell you." />

      <SplitSection id="convenience" eyebrow="Convenience Without Compromise"
        title={<>Personal attention, <em className="display__italic">wherever you are.</em></>}
        image="/images/refined/virtual-convenience.jpg"
        imageAlt="Woman waving warmly toward her laptop screen during a virtual consultation in a bright, minimalist ivory room"
        imagePosition="50% 25%">
        <p>Remote care in Arizona should never mean rushed care. You'll speak with the same aesthetic nurse injector who's planning your treatment — not a sales script.</p>
        <p>That continuity matters: informed decisions, appropriate medical evaluation where prescriptions are involved, and recommendations that account for your whole picture.</p>
        <div className="split-actions">
          <TextLink href={ROUTES.skincare}>Prescription Skincare</TextLink>
          <TextLink href={ROUTES.hair}>Hair Restoration</TextLink>
        </div>
      </SplitSection>

      <FaqBlock faqs={[
        { q: "Who can book a virtual consultation?", a: "Availability is subject to applicable service areas, clinical arrangements, and provider requirements. If you're outside Arizona, please inquire before assuming." },
        { q: "Can I receive a prescription through a virtual visit?", a: "Prescription treatments require appropriate medical evaluation and authorized prescribing provider approval. Capri, as a registered nurse, does not independently prescribe." },
        { q: "What can't be done virtually?", a: "Injectable assessment in full, hands-on skin examination, and anything where touch and clinical lighting change the answer. Those belong in clinic." },
        { q: "Is a virtual consultation useful if I want injectables?", a: "Very. It's an ideal place to understand options and prepare, even though final assessment happens in person." },
        { q: "What should I have ready?", a: "Your current products, medication list, and a sense of what bothers you most. Good light helps more than good makeup." },
      ]} />

      <EditorialCta title={<>Begin with <em className="display__italic">a conversation.</em></>}
        text="No commute, no pressure — just considered guidance about your aesthetic goals."
        image="/images/refined/virtual-closing.jpg" imageAlt="Woman speaking on a relaxed video call at a warm wooden table inside a sunlit home"
        imagePosition="50% 26%"
        primaryLabel="Begin With a Conversation" secondaryHref={ROUTES.inClinic} secondaryLabel="The Clinic Experience" />
    </>
  );
}

/* ================= 07 — PRIVATE EVENTS ================= */
export function EventsPage() {
  const onSubmit = (e: FormEvent) => { e.preventDefault(); };
  return (
    <>
      <FullHero crumbs={serviceCrumbs("Private Events")}
        eyebrow="Private Aesthetic Experiences"
        title={<>Beautiful moments, <em className="display__italic">shared together.</em></>}
        description="Thoughtfully coordinated private aesthetic experiences, group appointments, bridal celebrations, and personalized gatherings throughout Scottsdale and Phoenix."
        image="/images/refined/events-hero.jpg"
        imageAlt="Smiling bride in a soft ivory lace robe preparing in a warm, sunlit champagne-toned suite"
        imagePosition="62% 28%"
        ctaLabel="Plan Your Private Event" ctaHref="#inquire" />

      <section className="section section--ivory">
        <div className="container">
          <SectionHead eyebrow="Make It Personal" title={<>An occasion, <em className="display__italic">beautifully considered.</em></>}
            text="Private aesthetic events in Scottsdale and Phoenix work best when they feel like a gathering first and an appointment second." />
          <div className="event-types">
            <figure className="event-types__lead" data-reveal>
              <img src="/images/phase2/events-party.jpg" alt="Bride surrounded by friends enjoying pre-wedding moments indoors" width={1300} height={1000} loading="lazy" decoding="async" />
              <figcaption>Bridal celebrations, prepared with care.</figcaption>
            </figure>
            <div data-reveal>
              <DetailList items={[
                { title: "Intimate aesthetic gatherings", text: "A small group setting with an individual assessment for each guest interested in treatment." },
                { title: "Bridal celebrations", text: "Considered preparation for brides and their closest people, timed thoughtfully before the day." },
                { title: "Intimate group appointments", text: "Friends or colleagues who'd rather share the experience than book alone." },
                { title: "Private beauty experiences", text: "A bespoke gathering shaped around your occasion and your guests." },
              ]} />
              <figure className="event-types__small">
                <img src="/images/refined/events-small.jpg" alt="Two friends in ivory tops and soft beige head wraps sharing a calm beauty preparation moment together" width={1600} height={1067} loading="lazy" decoding="async" style={{ objectPosition: "50% 22%" }} />
              </figure>
            </div>
          </div>
        </div>
      </section>

      <Process tone="champagne" eyebrow="The Experience" title={<>Coordinated, so you can <em className="display__italic">enjoy it.</em></>}
        steps={[
          { title: "Tell Capri About Your Gathering", text: "Your date, location, group size, and the feeling you're hoping for." },
          { title: "Discuss Group Requirements", text: "Space, timing, and what's appropriate for the setting you have in mind." },
          { title: "Coordinate the Experience", text: "Details confirmed in advance, so the day itself feels effortless." },
          { title: "Individual Suitability & Assessment", text: "Every guest is assessed privately before any treatment is considered." },
        ]}
        note="Participation and treatments remain subject to individual assessment and appropriate clinical arrangements. A guest may always be advised to wait — gracefully, and without fuss." />

      <PhotoBanner eyebrow="Scottsdale & Phoenix"
        title={<>Gatherings across <em className="display__italic">the Valley.</em></>}
        text="Private events take place across Scottsdale, Phoenix, and the Greater Phoenix Metropolitan Area."
        image="/images/locations/arizona-golden.jpg"
        imageAlt="Golden-hour sunset over Arizona's Superstition Mountains with silhouetted saguaro cacti across the desert floor"
        imagePosition="55% 48%" />

      <section id="inquire" className="section section--ivory event-inquiry" aria-labelledby="inquire-title">
        <div className="container event-inquiry__grid">
          <div data-reveal>
            <Eyebrow>Event Inquiry</Eyebrow>
            <h2 id="inquire-title" className="display display--lg">Tell us about<br /><em className="display__italic">your gathering.</em></h2>
            <p className="event-inquiry__text">Share the shape of your occasion, and Capri will help you consider timing, setting, and what your group needs for a relaxed, well-coordinated experience.</p>
            <figure className="event-inquiry__figure">
              <img src="/images/refined/events-inquiry.jpg" alt="Two stylish women dressed in neutral cream robes smiling together before a private beauty gathering" width={1600} height={1067} loading="lazy" decoding="async" style={{ objectPosition: "50% 22%" }} />
            </figure>
          </div>
          <form className="form event-inquiry__form" onSubmit={onSubmit} noValidate data-reveal>
            <div className="form__row">
              <div className="field"><label htmlFor="ev-first">First Name</label><input id="ev-first" name="firstName" autoComplete="given-name" required /></div>
              <div className="field"><label htmlFor="ev-last">Last Name</label><input id="ev-last" name="lastName" autoComplete="family-name" required /></div>
            </div>
            <div className="form__row">
              <div className="field"><label htmlFor="ev-email">Email Address</label><input id="ev-email" name="email" type="email" autoComplete="email" required /></div>
              <div className="field"><label htmlFor="ev-phone">Phone Number</label><input id="ev-phone" name="phone" type="tel" autoComplete="tel" /></div>
            </div>
            <div className="form__row">
              <div className="field"><label htmlFor="ev-date">Preferred Event Date</label><input id="ev-date" name="eventDate" type="text" placeholder="Month or preferred weekend" /></div>
              <div className="field"><label htmlFor="ev-size">Approximate Group Size</label><input id="ev-size" name="groupSize" type="text" inputMode="numeric" placeholder="For example, 6" /></div>
            </div>
            <div className="field"><label htmlFor="ev-location">Event Location</label><input id="ev-location" name="eventLocation" type="text" placeholder="City or neighborhood in the Valley" /></div>
            <div className="field"><label htmlFor="ev-comments">Additional Comments</label><textarea id="ev-comments" name="comments" rows={4} placeholder="Tell us about the occasion" /></div>
            <p className="form__privacy">Please don't include sensitive medical information or clinical photographs. Medical details belong in a private consultation through the appropriate secure platform.</p>
            <div className="form__actions">
              <button type="submit" className="btn btn--light"><span>Inquire About an Event</span><span className="btn__arrow" aria-hidden="true">→</span></button>
            </div>
          </form>
        </div>
      </section>

      <section className="section section--olive statement">
        <div className="container statement__inner" data-reveal>
          <Eyebrow tone="champagne">Private Aesthetic Events</Eyebrow>
          <h2 className="display display--xl statement__title">An experience <em className="display__italic">worth sharing.</em></h2>
          <p className="statement__text">Thoughtful assessment, beautiful company, and care that honors every face in the room.</p>
          <div className="statement__actions"><Button href="#inquire" variant="dark">Let's Plan Your Event</Button></div>
        </div>
      </section>
    </>
  );
}
