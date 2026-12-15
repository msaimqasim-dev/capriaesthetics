import type { ReactNode } from "react";
import { TextLink } from "../components/ui";
import { EditorialCta, SplitSection } from "../components/inner";
import { DarkHero, DetailList, FaqBlock, FullHero, IvoryHero, Process, Related, SectionHead, Statement, TREATMENT_LINKS, treatmentCrumbs } from "../components/service";
import { ROUTES } from "../lib/router";

/* Phase 2 — five treatment pages, shared structure, distinct compositions */

type Treatment = {
  key: string; crumb: string; hero: "dark" | "ivory" | "full"; flip?: boolean; areasTone: "ivory" | "champagne";
  eyebrow: string; title: ReactNode; description: string; heroImage: string; heroAlt: string; heroPosition?: string;
  introEyebrow: string; introTitle: ReactNode; intro: string[]; introImage: string; introAlt: string; introCaption?: string; introPosition?: string; introPortrait?: boolean;
  areasEyebrow: string; areasTitle: ReactNode; areasText: string; areas: { title: string; text: string }[]; areasNote?: string;
  approachTitle: ReactNode; approachText: string;
  expect: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
  related: string[]; ctaTitle: ReactNode; ctaText: string; ctaImage: string; ctaAlt: string; ctaPosition?: string;
  extraLink?: { label: string; href: string; text: string };
};

const EXPECT = (treatment: string) => [
  { title: "Consultation & Assessment", text: "Your goals, medical history, and features reviewed together before anything is recommended." },
  { title: "Personalized Planning", text: `Whether ${treatment} suits you, what it can and can't do, and the risks worth understanding.` },
  { title: "Your Treatment", text: "Care in an appropriate clinical setting in Scottsdale, with comfort and clear aftercare." },
  { title: "Follow-Up", text: "Review at the right interval, when refinement can be judged fairly rather than guessed at." },
];

const TREATMENTS: Treatment[] = [
  {
    key: "neurotoxins", crumb: "Neurotoxins", hero: "dark", areasTone: "champagne",
    eyebrow: "Neurotoxins & Wrinkle Relaxation",
    title: <>Soften the lines.<br /><em className="display__italic">Preserve the expression.</em></>,
    description: "Neurotoxin treatments in Scottsdale and wrinkle relaxers in Phoenix, designed around facial movement, expression lines, and your individual goals.",
    heroImage: "/images/refined/neuro-hero.jpg",
    heroAlt: "Close-up natural-light portrait of a woman gazing upward, highlighting authentic brow expression and skin texture",
    heroPosition: "50% 48%",
    introEyebrow: "Neurotoxin Treatments · Scottsdale",
    introTitle: <>What neurotoxins <em className="display__italic">actually do.</em></>,
    intro: [
      "Neurotoxin treatments temporarily relax the small muscles that fold the skin when you frown, squint, or raise your brows. With less folding, certain expression lines can appear softer — and new lines may be slower to settle in.",
      "They don't add volume, lift tissue, or change who you are. Used thoughtfully by an aesthetic nurse injector in Scottsdale and Phoenix, a wrinkle relaxer simply lets your face look as rested as you feel.",
    ],
    introImage: "/images/refined/neuro-intro.jpg",
    introAlt: "Aesthetic provider reviewing a personalized treatment plan alongside a client in a softly lit clinic room",
    introPosition: "50% 24%",
    introCaption: "Precision begins with how your face moves.",
    areasEyebrow: "Treatment Areas", areasTitle: <>Where relaxation <em className="display__italic">helps most.</em></>,
    areasText: "Forehead wrinkle treatment, frown line treatment, and crow's feet treatment are the most common requests — but they're assessed together, because these muscles work as a team.",
    areas: [
      { title: "Forehead lines", text: "Horizontal lines from raising the brows, softened without flattening your expression." },
      { title: "Frown lines", text: "The vertical lines between the brows that can make a rested face look stern." },
      { title: "Crow's feet", text: "Fine lines at the outer eyes, considered alongside how you naturally smile." },
      { title: "Full-face assessment", text: "Movement reviewed as a whole, so one area isn't treated at another's expense." },
      { title: "Appropriate lower-face treatments", text: "Select lower-face concerns, where assessment shows relaxation is the right tool." },
    ],
    areasNote: "Capri discusses product selection with you at consultation, based on how your muscles move and the longevity that suits your goals. Medical indications beyond aesthetic treatment belong with your treating provider.",
    approachTitle: <>Movement first.<br /><em className="display__italic">Dose second.</em></>,
    approachText: "Capri assesses how strongly your muscles pull, how your brows sit, and what you want to keep. Natural-looking results come from that assessment — never from a standard number of units, and never with a guarantee attached.",
    expect: EXPECT("a neurotoxin treatment"),
    faqs: [
      { q: "What are neurotoxin treatments?", a: "Prescription injectables that temporarily relax targeted muscles, reducing the skin folding that creates expression lines. The effect is gradual and temporary." },
      { q: "Am I a suitable candidate?", a: "Many adults are, but pregnancy, certain neuromuscular conditions, medications, and your anatomy all matter. Suitability is confirmed at assessment." },
      { q: "How is my treatment personalized?", a: "By muscle strength, brow position, existing asymmetry, and the expression you want to preserve. Two people rarely receive the same plan." },
      { q: "When might I notice a change?", a: "Many people notice softening within several days, with the full effect typically assessed around two weeks. Individual timing varies." },
      { q: "How long do results usually last?", a: "Often around three to four months, though muscle strength, dose, metabolism, and product all influence longevity." },
      { q: "How do I book a consultation?", a: "Through the booking pathways on this site. Individual injectable appointments take place primarily in the clinical setting in Scottsdale." },
    ],
    related: ["fillers", "skin", "bio"],
    ctaTitle: <>Rested, <em className="display__italic">still entirely you.</em></>,
    ctaText: "Personalized neurotoxin treatments in Scottsdale and Phoenix, planned around your expression.",
    ctaImage: "/images/refined/neuro-closing.jpg", ctaAlt: "Serene editorial portrait of a woman with closed eyes and relaxed brow resting in a soft beam of warm neutral light", ctaPosition: "50% 20%",
  },
  {
    key: "fillers", crumb: "Dermal Fillers", hero: "ivory", flip: true, areasTone: "ivory",
    eyebrow: "Dermal Fillers & Facial Balancing",
    title: <>Harmony in <em className="display__italic">every detail.</em></>,
    description: "Dermal fillers in Scottsdale — including lip fillers in Scottsdale and facial balancing in Phoenix — planned around proportion, definition, and natural-looking volume.",
    heroImage: "/images/phase2/profile-elegant.jpg",
    heroAlt: "Side profile portrait against a neutral background",
    heroPosition: "50% 46%",
    introEyebrow: "Facial Balancing · Scottsdale & Phoenix",
    introTitle: <>Proportion, <em className="display__italic">not perfection.</em></>,
    intro: [
      "Facial balancing is an individualized way of understanding how your features relate to one another — chin to lips, cheeks to jawline, profile to front view. Dermal fillers are simply one tool within that understanding.",
      "The goal is never a different identity, and your natural features don't require correction. Sometimes a small restoration of volume helps everything else look like itself again.",
    ],
    introImage: "/images/refined/fillers-intro.jpg",
    introAlt: "Aesthetic practitioner wearing black medical gloves administering a precise cheek and midface dermal filler treatment",
    introPosition: "50% 24%",
    introPortrait: true,
    introCaption: "Your features, in conversation with each other.",
    areasEyebrow: "Treatment Areas", areasTitle: <>Considered, <em className="display__italic">feature by feature.</em></>,
    areasText: "Lip enhancement, cheek restoration, and chin and jawline definition are rarely planned in isolation. Natural-looking dermal fillers depend on restraint across the whole face.",
    areas: [
      { title: "Lip enhancement", text: "Shape, hydration, and proportion — with your natural lip as the blueprint." },
      { title: "Cheek restoration", text: "Gentle support where volume has changed, rather than new contour." },
      { title: "Chin definition", text: "Projection considered against your profile and lower lip." },
      { title: "Jawline contouring", text: "Definition where structure allows it to look like yours." },
      { title: "Facial volume restoration", text: "Gradual, staged restoration for faces that have lost fullness over time." },
      { title: "Individualized facial balancing", text: "A whole-face plan, often staged across visits rather than done at once." },
    ],
    approachTitle: <>Less, placed<br /><em className="display__italic">beautifully.</em></>,
    approachText: "Capri favors staging treatment and reviewing healed results before adding anything further. It's slower, and it's how enhancements stay looking like you.",
    expect: EXPECT("dermal filler treatment"),
    faqs: [
      { q: "What are dermal fillers?", a: "Injectable gels, most commonly hyaluronic acid based, placed to restore volume or support structure in specific areas. Products differ in firmness and behavior, so selection matters." },
      { q: "What does facial balancing mean?", a: "Assessing proportions across the whole face before treating any one feature, so enhancements support your natural harmony." },
      { q: "Will I still look like myself?", a: "That is the explicit goal. Conservative planning, staging, and review are how natural-looking results are protected — though no outcome can be guaranteed." },
      { q: "Am I a suitable candidate?", a: "Suitability depends on anatomy, medical history, previous filler, and expectations. Sometimes the right answer is dissolving, waiting, or doing nothing." },
      { q: "How long do fillers last?", a: "It varies considerably by product, area, movement, and metabolism — from several months to well beyond a year in some areas." },
      { q: "Do I need a consultation first?", a: "Yes. Filler treatment requires assessment and a frank discussion of risks, including rare but serious ones, before planning." },
    ],
    related: ["neurotoxins", "bio", "skin"],
    ctaTitle: <>Harmony, <em className="display__italic">never exaggeration.</em></>,
    ctaText: "Dermal fillers and facial balancing in Scottsdale and Phoenix, planned around your proportions.",
    ctaImage: "/images/phase1/inclusive-skin.jpg", ctaAlt: "Warm macro editorial close-up showing natural lip contours and skin tones across two faces", ctaPosition: "50% 45%",
  },
  {
    key: "bio", crumb: "Biostimulators", hero: "full", areasTone: "champagne",
    eyebrow: "Biostimulators & Regenerative Aesthetics",
    title: <>A considered approach to <em className="display__italic">graceful aging.</em></>,
    description: "Discover collagen-stimulating and regenerative aesthetic treatment options as part of an individualized approach to skin quality and facial rejuvenation.",
    heroImage: "/images/refined/bio-hero.jpg",
    heroAlt: "Refined editorial portrait of a mature silver-haired woman in a cream ribbed turtleneck seated against a deep olive backdrop",
    heroPosition: "62% 20%",
    introEyebrow: "Regenerative Aesthetics · Arizona",
    introTitle: <>Supporting the skin <em className="display__italic">you're in.</em></>,
    intro: [
      "Collagen gives skin its firmness, and we produce less of it every year. Biostimulators in Scottsdale are intended to encourage your own collagen production over time, which makes them fundamentally different from a filler that adds volume immediately.",
      "Regenerative aesthetics is therefore a gradual philosophy: personalized skin rejuvenation measured in months, suited to people who prefer subtle, cumulative change.",
    ],
    introImage: "/images/refined/bio-intro.jpg",
    introAlt: "Mature woman gently massaging nourishing moisturizer into her neck in soft warm morning daylight",
    introPosition: "50% 30%",
    introCaption: "Clinical science, applied patiently.",
    areasEyebrow: "Regenerative Options", areasTitle: <>Options, <em className="display__italic">carefully distinguished.</em></>,
    areasText: "Regenerative treatments aren't interchangeable, and none produces guaranteed results. These categories frame the conversation you'll have at consultation.",
    areas: [
      { title: "Collagen-stimulating treatments", text: "Options intended to improve firmness and skin quality gradually." },
      { title: "Collagen stimulators", text: "Treatments designed to encourage your own collagen over a series of visits, where assessment shows they suit your skin." },
      { title: "Platelet-rich approaches", text: "Regenerative options considered through clinical review, your medical history, and what your skin actually needs." },
      { title: "Regenerative treatment planning", text: "Sequencing regenerative care with injectables, laser, and skincare." },
    ],
    areasNote: "Regenerative options aren't interchangeable. Capri recommends a specific approach only after assessing your skin, history, and timeline.",
    approachTitle: <>Gradual is<br /><em className="display__italic">the point.</em></>,
    approachText: "Collagen stimulation in Phoenix and Scottsdale rewards patience. Capri plans these treatments as a series with review points, so progress is judged honestly rather than hoped for.",
    expect: EXPECT("regenerative treatment"),
    faqs: [
      { q: "How is this different from dermal filler?", a: "Filler adds volume where it's placed. Collagen-stimulating treatments aim to improve your own tissue quality over time, so change is slower and subtler." },
      { q: "When would I see a difference?", a: "Typically gradually, over weeks to months and often across a series. Individual response varies considerably." },
      { q: "Which regenerative treatment is right for me?", a: "That depends on your skin quality, medical history, and how gradual you'd like change to be. Capri reviews the appropriate options with you rather than selling a single product." },
      { q: "Who tends to suit this approach?", a: "People concerned with firmness and skin quality who prefer gradual change — suitability is still confirmed individually." },
      { q: "Can regenerative care combine with other treatments?", a: "Often, yes. Sequencing with neurotoxins, laser, or skincare is part of personalized planning." },
    ],
    related: ["laser", "skin", "fillers"],
    ctaTitle: <>Aging, <em className="display__italic">on your terms.</em></>,
    ctaText: "Graceful aging treatments considered as part of your whole aesthetic plan.",
    ctaImage: "/images/refined/bio-closing.jpg", ctaAlt: "Serene editorial side profile of a woman in textured cream knitwear against a deep dark neutral backdrop", ctaPosition: "45% 22%",
  },
  {
    key: "laser", crumb: "Laser Treatments", hero: "dark", areasTone: "ivory",
    eyebrow: "Laser & Energy-Based Treatments",
    title: <>Renew. Refine. <em className="display__italic">Reveal.</em></>,
    description: "Explore advanced technology-based treatment options designed around individual skin concerns, texture, tone, and rejuvenation goals.",
    heroImage: "/images/refined/laser-hero.jpg",
    heroAlt: "Practitioner treating a client wearing black protective eyewear with a clinical light-based handpiece",
    heroPosition: "60% 32%",
    introEyebrow: "Laser Skin Rejuvenation · Scottsdale",
    introTitle: <>Technology, chosen <em className="display__italic">for your skin.</em></>,
    intro: [
      "Laser treatments in Phoenix and Scottsdale aren't one procedure. Laser, IPL, and radiofrequency technologies use different energy, reach different depths, and suit different concerns and skin tones.",
      "Personalized technology selection is the treatment, in a sense. The wrong device for your skin won't simply work less well — it may not be appropriate at all.",
    ],
    introImage: "/images/concierge/care-lifestyle.jpg",
    introAlt: "Clinician wearing black medical gloves performing a sleek energy-based facial device treatment on a male client",
    introPosition: "50% 42%",
    introCaption: "Precise energy, professionally delivered.",
    areasEyebrow: "Treatment Collection", areasTitle: <>Five technologies, <em className="display__italic">distinct purposes.</em></>,
    areasText: "From skin resurfacing in Arizona to laser hair removal in Scottsdale, each technology below serves a distinct purpose — and suits some skin better than others.",
    areas: [
      { title: "Laser skin resurfacing", text: "Focused light energy addressing texture, fine lines, and surface quality." },
      { title: "IPL photofacials", text: "Broad-spectrum light, often considered for sun damage and uneven tone. Not a laser, and not suitable for every skin tone." },
      { title: "RF microneedling", text: "Radiofrequency delivered through fine needles, aimed at firmness and texture at depth." },
      { title: "Laser hair removal", text: "A series-based approach, planned around hair color, skin tone, and area." },
      { title: "Skin rejuvenation", text: "Energy-based plans sequenced with skincare for cumulative quality." },
    ],
    areasNote: "No technology is universally suitable for every skin type, and recovery times aren't identical. Both are discussed candidly at consultation.",
    approachTitle: <>Skin tone is<br /><em className="display__italic">clinical information.</em></>,
    approachText: "Arizona sun, pigmentation history, recent tanning, and medications all shape what's safe for you. Capri will recommend waiting — or a different treatment entirely — when the timing isn't right.",
    expect: EXPECT("energy-based treatment"),
    faqs: [
      { q: "What's the difference between laser, IPL, and RF?", a: "Laser uses focused light, IPL uses broad-spectrum light, and radiofrequency uses electrical energy to heat tissue. They treat different concerns and carry different suitability rules." },
      { q: "Is laser suitable for my skin tone?", a: "It depends on the device, your tone, and your pigmentation history. That's assessed individually; some technologies aren't appropriate for deeper tones." },
      { q: "How much downtime should I expect?", a: "Anything from a day of redness to a proper recovery week, depending on treatment intensity. You'll know before you commit." },
      { q: "How many sessions will I need?", a: "Many energy-based treatments work as a series. Your plan will say so upfront rather than after the first visit." },
      { q: "How do I know which technology I need?", a: "Bring the concern, not the device name. Capri assesses tone, texture, pigmentation, and timing, then recommends the technology — or a different treatment entirely — that fits." },
    ],
    related: ["skin", "bio", "neurotoxins"],
    ctaTitle: <>Clarity begins with <em className="display__italic">assessment.</em></>,
    ctaText: "Laser, IPL, and RF options considered against your skin — not a device menu.",
    ctaImage: "/images/refined/laser-closing.jpg", ctaAlt: "Aesthetic specialist in a taupe uniform calibrating a modern clinical laser touchscreen console", ctaPosition: "55% 28%",
  },
  {
    key: "skin", crumb: "Advanced Skin Health", hero: "ivory", areasTone: "champagne",
    eyebrow: "Advanced Skin Health",
    title: <>Healthy skin.<br /><em className="display__italic">Beautifully considered.</em></>,
    description: "Discover a personalized approach to skin health, professional treatments, and thoughtful skincare routines designed around your individual concerns.",
    heroImage: "/images/refined/skin-hero.jpg",
    heroAlt: "Aesthetic specialist in neutral gloves performing a microneedling and serum skin-rejuvenation treatment in a warm ivory room",
    heroPosition: "50% 54%",
    introEyebrow: "Advanced Skin Health · Scottsdale",
    introTitle: <>Understanding <em className="display__italic">your skin.</em></>,
    intro: [
      "Injectables get the attention, but skin quality does most of the work. Advanced skin health in Scottsdale starts with understanding your barrier, pigmentation, sensitivity, and Arizona sun exposure before choosing a treatment.",
      "Professional skincare in Phoenix and Scottsdale works best as a rhythm: in-clinic treatments at sensible intervals, supported by a routine you'll actually maintain.",
    ],
    introImage: "/images/phase2/facial-serum.jpg",
    introAlt: "Close-up of a glass pipette dispensing clear rejuvenating serum onto luminous, natural skin",
    introPosition: "50% 40%",
    introCaption: "Skin health, before everything else.",
    areasEyebrow: "Treatment Categories", areasTitle: <>Professional care, <em className="display__italic">personally planned.</em></>,
    areasText: "Microneedling in Scottsdale, chemical peels in Phoenix, and pigmentation treatment options each solve a different problem — sequencing them well is where results come from.",
    areas: [
      { title: "Chemical peels", text: "In-clinic resurfacing chosen by strength for tone, texture, and congestion." },
      { title: "Microneedling", text: "Controlled micro-injury intended to support collagen and refine texture." },
      { title: "Professional facial treatments", text: "Treatment-led facials, not simply relaxing ones — though they can be both." },
      { title: "Pigmentation management", text: "A gradual, sun-aware approach to uneven tone and melasma-prone skin." },
      { title: "Personalized skincare regimens", text: "A coherent daily routine that maintains what clinic treatments achieve." },
    ],
    areasNote: "Chemical peels are an in-clinic treatment, chosen by strength for your skin and timed with Arizona sun in mind.",
    approachTitle: <>Routine is<br /><em className="display__italic">the treatment.</em></>,
    approachText: "Capri's esthetics background shows here: sun protection, barrier health, and honest product guidance matter as much as any appointment. Personalized skin rejuvenation is mostly what happens between visits.",
    expect: EXPECT("skin health treatment"),
    faqs: [
      { q: "Which skin treatment should I start with?", a: "The one your skin can tolerate. Barrier health comes first, which sometimes means calming skin before resurfacing it." },
      { q: "How often should I have professional treatments?", a: "Intervals depend on treatment intensity and your response. More frequent isn't automatically better." },
      { q: "Can pigmentation be removed completely?", a: "Pigmentation is managed rather than promised away, particularly melasma in an Arizona climate. Sun protection is non-negotiable." },
      { q: "Do I need prescription skincare too?", a: "Sometimes. When a concern needs ingredients or supervision beyond over-the-counter care, prescription pathways require medical evaluation and prescribing provider approval." },
      { q: "What should I stop using before treatment?", a: "You'll receive specific guidance; retinoids and exfoliants often pause briefly around resurfacing treatments." },
    ],
    related: ["laser", "bio", "neurotoxins"],
    ctaTitle: <>Skin first. <em className="display__italic">Everything follows.</em></>,
    ctaText: "A personalized skin health plan for Scottsdale and Phoenix, built around your skin's actual needs.",
    ctaImage: "/images/refined/skin-closing.jpg", ctaAlt: "Woman gently performing a restorative facial massage beside a sunlit mirror in a warm neutral room", ctaPosition: "50% 24%",
    extraLink: { label: "Prescription Skincare", href: ROUTES.skincare, text: "When your skin needs more than a routine can offer, prescription pathways begin with medical evaluation." },
  },
];

function TreatmentPage({ t }: { t: Treatment }) {
  const heroProps = {
    crumbs: treatmentCrumbs(t.crumb), eyebrow: t.eyebrow, title: t.title,
    description: t.description, image: t.heroImage, imageAlt: t.heroAlt, imagePosition: t.heroPosition,
    ctaLabel: "Book With Capri, RN In Clinic",
    secondary: { label: "What to Expect", href: "#expect" },
  };
  const related = TREATMENT_LINKS.filter((l) => t.related.includes(l.key));
  return (
    <>
      {t.hero === "dark" && <DarkHero {...heroProps} />}
      {t.hero === "ivory" && <IvoryHero {...heroProps} meta={["In-Clinic · Scottsdale", "Individual Assessment", "Capri Wagenti, BSN, RN"]} />}
      {t.hero === "full" && <FullHero {...heroProps} />}

      <SplitSection id="introduction" flip={t.flip} eyebrow={t.introEyebrow} title={t.introTitle}
        image={t.introImage} imageAlt={t.introAlt} imageCaption={t.introCaption} imagePosition={t.introPosition} portrait={t.introPortrait}>
        {t.intro.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
        {t.extraLink && (
          <div className="cross-link">
            <p>{t.extraLink.text}</p>
            <TextLink href={t.extraLink.href}>Explore {t.extraLink.label}</TextLink>
          </div>
        )}
      </SplitSection>

      <section className={`section section--${t.areasTone}`} id="areas">
        <div className="container">
          <SectionHead eyebrow={t.areasEyebrow} title={t.areasTitle} text={t.areasText} />
          <DetailList items={t.areas} />
          {t.areasNote && <p className="note">{t.areasNote}</p>}
        </div>
      </section>

      <Statement eyebrow="The Capri Approach" title={t.approachTitle} text={t.approachText}
        cta={{ label: "Meet Capri", href: ROUTES.meetCapri }} />

      <Process id="expect" eyebrow="What To Expect" title={<>From consultation <em className="display__italic">to follow-up.</em></>}
        steps={t.expect}
        note="Capri Wagenti, BSN, RN, is a registered nurse. Medical aesthetic treatments are subject to appropriate clinical oversight, individual assessment, and authorized prescribing provider approval where applicable. Results aren't guaranteed and vary by person." />

      <FaqBlock tone={t.areasTone === "ivory" ? "champagne" : "ivory"} faqs={t.faqs} />
      <Related links={related} />
      <EditorialCta title={t.ctaTitle} text={t.ctaText} image={t.ctaImage} imageAlt={t.ctaAlt} imagePosition={t.ctaPosition}
        primaryLabel="Book With Capri" secondaryHref={ROUTES.inClinic} secondaryLabel="All In-Clinic Treatments" />
    </>
  );
}

const by = (k: string) => TREATMENTS.find((t) => t.key === k)!;
export const NeurotoxinsPage = () => <TreatmentPage t={by("neurotoxins")} />;
export const FillersPage = () => <TreatmentPage t={by("fillers")} />;
export const BiostimulatorsPage = () => <TreatmentPage t={by("bio")} />;
export const LaserPage = () => <TreatmentPage t={by("laser")} />;
export const SkinHealthPage = () => <TreatmentPage t={by("skin")} />;
