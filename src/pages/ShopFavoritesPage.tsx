import { useState } from "react";
import { Eyebrow, TextLink } from "../components/ui";
import { EditorialCta, PathwayLinks } from "../components/inner";
import { ROUTES } from "../lib/router";

/* ------------------------------------------------------------------
 * Phase 3 — Page 02: Shop My Favorites (/shop-my-favorites)
 * ------------------------------------------------------------------ */

const SHOP_CATEGORIES = [
  {
    id: "professional",
    filter: "Professional Skincare",
    title: "Professional Skincare",
    desc: "Professional-grade formulations chosen for tolerance, barrier support, and skin that is preparing for — or recovering from — clinical treatments.",
    image: "/images/refined/shop-cat-pro.jpg",
    alt: "Amber glass mist bottle resting on a sculpted wood tray with dried botanicals against warm ivory linen",
  },
  {
    id: "daily",
    filter: "Daily Skincare Essentials",
    title: "Everyday Skincare Essentials",
    desc: "Gentle cleansers, barrier-supporting moisturizers, and the quiet staples that make a morning and evening routine sustainable.",
    image: "/images/refined/shop-cat-daily.jpg",
    alt: "Amber glass dropper bottle nestled beside smooth natural river stones on a soft ivory surface",
  },
  {
    id: "sunscreen",
    filter: "Sunscreen",
    title: "Sunscreen & Sun Protection",
    desc: "Daily broad-spectrum protection that sits comfortably under makeup and holds up in Arizona sun — the most important step in any routine.",
    image: "/images/refined/shop-cat-spf.jpg",
    alt: "White SPF 50 sunscreen bottles in soft sunlight and shadow",
  },
  {
    id: "rx",
    filter: "Prescription Skincare",
    title: "Prescription Skincare",
    desc: "Targeted care for acne, pigmentation, melasma, and texture, arranged through medical evaluation rather than an online shelf.",
    image: "/images/phase2/skincare-dark2.jpg",
    alt: "Two dark amber glass dropper bottles styled on matte black volcanic stones in moody studio light",
  },
  {
    id: "hair",
    filter: "Hair Restoration",
    title: "Hair Restoration",
    desc: "Consultation-led hair and scalp care for women and men, supported by gentle daily rituals at home.",
    image: "/images/refined/shop-cat-hair.jpg",
    alt: "Hand reaching for matte white hair and skincare bottles arranged on sculptural pale stones against a taupe backdrop",
  },
  {
    id: "wellness",
    filter: "Beauty & Wellness Favorites",
    title: "Beauty & Wellness Favorites",
    desc: "Beauty tools, bath rituals, and everyday discoveries that make consistent self-care feel like a pleasure rather than a task.",
    image: "/images/refined/shop-cat-beauty.jpg",
    alt: "Makeup brushes and neutral eyeshadows arranged with dried botanicals",
  },
] as const;

type CollectionGuide = {
  id: string;
  collection: string;
  name: string;
  category: string;
  label: string;
  description: string;
  points: string[];
  image: string;
  alt: string;
  ctaLabel: string;
  ctaHref: string;
};

const COLLECTIONS: CollectionGuide[] = [
  {
    id: "daily-essentials",
    collection: "Daily Skincare Essentials",
    name: "The Morning & Evening Foundation",
    category: "Daily Skincare Essentials",
    label: "Cleansing · Barrier Support",
    description:
      "A good routine begins with skin that feels comfortable. Gentle cleansing and a barrier-supporting moisturizer create the foundation every active, treatment, and Arizona summer depends on.",
    points: ["Cleansing without tightness", "Moisture matched to your skin type", "Fewer steps, used consistently"],
    image: "/images/phase3/shop-prod-1.jpg",
    alt: "Pair of minimalist cream skincare squeeze tubes arranged on textured raw beige linen",
    ctaLabel: "Advanced Skin Health",
    ctaHref: ROUTES.skinHealth,
  },
  {
    id: "cleansers-moisturizers",
    collection: "Professional Skincare",
    name: "Clinical-Grade Skin Support",
    category: "Professional Skincare",
    label: "Before & After Treatments",
    description:
      "Professional skincare earns its place through formulation and tolerance. Capri discusses what's appropriate for your skin during consultation, particularly around laser, peels, and microneedling.",
    points: ["Preparation before resurfacing", "Recovery support afterward", "Guidance matched to your treatment plan"],
    image: "/images/refined/shop-prod-pro.jpg",
    alt: "Muted olive-tinted glass serum bottles and cream jar casting crisp sunlight shadows on soft stone",
    ctaLabel: "The Clinic Experience",
    ctaHref: ROUTES.inClinic,
  },
  {
    id: "sunscreen",
    collection: "Sunscreen",
    name: "Daily Sun Protection",
    category: "Sunscreen",
    label: "The Non-Negotiable",
    description:
      "In Scottsdale and Phoenix, sunscreen protects every other investment you make in your skin. The right one is simply the formula you'll wear generously every morning and reapply without thinking twice.",
    points: ["Broad-spectrum daily coverage", "Pigment-aware choices", "Comfortable under makeup"],
    image: "/images/phase3/shop-prod-3.jpg",
    alt: "Two tubes of SPF 50+ sunscreen on a woven mat in warm light",
    ctaLabel: "Skin Health Guidance",
    ctaHref: ROUTES.skinHealth,
  },
  {
    id: "serums-ingredients",
    collection: "Prescription Skincare",
    name: "Targeted Treatment, Medically Evaluated",
    category: "Prescription Skincare",
    label: "Acne · Pigment · Texture",
    description:
      "When acne, melasma, or texture needs ingredients and supervision beyond a retail shelf, prescription skincare in Arizona begins with medical evaluation and authorized prescribing provider approval.",
    points: ["Individual medical evaluation", "Strengths matched to tolerance", "Ongoing skin health support"],
    image: "/images/refined/shop-prod-rx.jpg",
    alt: "Amber serum bottle and glass pipette arranged beside dried bronze eucalyptus leaves on veined marble",
    ctaLabel: "Explore Prescription Skincare",
    ctaHref: ROUTES.skincare,
  },
  {
    id: "hair-restoration",
    collection: "Hair Restoration",
    name: "Hair & Scalp Care",
    category: "Hair Restoration",
    label: "Women & Men",
    description:
      "Hair thinning deserves evaluation before products. A consultation looks at pattern, history, and possible causes, then pairs medically evaluated pathways with gentle scalp and hair care at home.",
    points: ["Honest assessment first", "Realistic timelines in months", "Supportive daily rituals"],
    image: "/images/phase3/shop-cat-hair.jpg",
    alt: "Dark apothecary hair-care bottles and wooden combs casting dramatic shadows on a warm taupe surface",
    ctaLabel: "Explore Hair Restoration",
    ctaHref: ROUTES.hair,
  },
  {
    id: "beauty-wellness",
    collection: "Beauty & Wellness Favorites",
    name: "Tools & Everyday Rituals",
    category: "Beauty & Wellness Favorites",
    label: "Beauty · Bath · Rest",
    description:
      "The small things matter: a brush that doesn't pull, linen that feels good against skin, and an evening ritual calm enough to keep. Thoughtful tools make consistency easier.",
    points: ["Gentle beauty tools", "Restorative evening rituals", "Everyday wellness discoveries"],
    image: "/images/refined/shop-prod-wellness.jpg",
    alt: "Minimalist white skincare dispenser arranged alongside a green jade facial roller and gua sha stone on dark marble",
    ctaLabel: "Read The Aesthetic Edit",
    ctaHref: ROUTES.edit,
  },
];

export function ShopFavoritesPage() {
  const [selectedFilter, setSelectedFilter] = useState<string>("All");
  const visibleProducts =
    selectedFilter === "All"
      ? COLLECTIONS
      : COLLECTIONS.filter((p) => p.category === selectedFilter);

  const handleCategoryClick = (filter: string) => {
    setSelectedFilter(filter);
    const el = document.getElementById("collections");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      {/* 01 — Still-life Editorial Hero */}
      <section className="shop-hero" aria-labelledby="shop-hero-title">
        <div className="shop-hero__media" aria-hidden="true">
          <img
            src="/images/phase1/skincare-dark.jpg"
            alt="Curated matte white skincare bottles and wooden dry brush arranged on a dark stone tray against deep matte slate"
            width={1400}
            height={933}
            decoding="async"
            style={{ objectPosition: "70% 60%" }}
          />
          <div className="shop-hero__shade" />
        </div>
        <div className="container shop-hero__inner">
          <div className="shop-hero__panel" data-reveal>
            <Eyebrow tone="champagne">The Capri Edit</Eyebrow>
            <h1 id="shop-hero-title" className="display display--xl">
              Shop My <em className="display__italic">Favorites.</em>
            </h1>
            <p className="shop-hero__desc">
              A thoughtful collection of skincare essentials, beauty discoveries and wellness
              favorites selected to inspire your everyday routine.
            </p>
            <div className="hero-actions">
              <a href="#collections" className="btn btn--dark">
                <span>Browse the Collection</span>
                <span className="btn__arrow" aria-hidden="true">→</span>
              </a>
              <TextLink href={ROUTES.skincare} tone="ivory">
                Prescription Skincare
              </TextLink>
            </div>
            <p className="hero-note hero-note--light">
              Curated by category, guided by consultation where your skin needs more.
            </p>
          </div>
        </div>
      </section>

      {/* 02 — Featured Collection */}
      <section className="section section--ivory shop-featured" aria-labelledby="considered-title">
        <div className="container shop-featured__grid">
          <figure className="shop-featured__media" data-reveal>
            <img
              src="/images/refined/shop-featured.jpg"
              alt="Minimalist amber glass skincare bottle balanced on raw sculptural wood and neutral stone blocks"
              width={1600}
              height={1067}
              loading="lazy"
              decoding="async"
            />
          </figure>
          <div className="shop-featured__copy" data-reveal>
            <Eyebrow>Featured Collection</Eyebrow>
            <h2 id="considered-title" className="display display--lg">
              Considered <em className="display__italic">essentials.</em>
            </h2>
            <p>
              Discover products and recommendations that complement a thoughtful approach to
              skincare, beauty and everyday wellness.
            </p>
            <p className="shop-featured__sub">
              Rather than chasing crowded shelves or endless launches, the edit favors
              formulation, tolerance, and routines you'll actually keep — with consultation
              guidance whenever a concern deserves more than a product.
            </p>
          </div>
        </div>
      </section>

      {/* 03 — Shop by Category */}
      <section className="section section--ivory shop-cats" aria-labelledby="cats-title">
        <div className="container">
          <header className="section-head section-head--split" data-reveal>
            <div>
              <Eyebrow>Shop by Category</Eyebrow>
              <h2 id="cats-title" className="display display--lg">
                Six quiet <em className="display__italic">edits.</em>
              </h2>
            </div>
            <p className="section-head__text">
              Six categories organize everything from daily cleansing to medically evaluated
              prescription care, so you can start with what your skin actually needs.
            </p>
          </header>

          <div className="shop-cats__grid">
            {SHOP_CATEGORIES.map((cat, idx) => (
              <article
                key={cat.id}
                className={`shop-cat shop-cat--${idx}`}
                data-reveal
              >
                <button
                  type="button"
                  className="shop-cat__media"
                  onClick={() => handleCategoryClick(cat.filter)}
                  aria-label={`Explore ${cat.title}`}
                >
                  <img
                    src={cat.image}
                    alt={cat.alt}
                    width={1000}
                    height={800}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="shop-cat__num" aria-hidden="true">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </button>
                <div className="shop-cat__body">
                  <h3 className="display display--sm">{cat.title}</h3>
                  <p>{cat.desc}</p>
                  <button
                    type="button"
                    className="textlink textlink--olive"
                    onClick={() => handleCategoryClick(cat.filter)}
                  >
                    <span>Explore Category</span>
                    <span className="textlink__arrow" aria-hidden="true">→</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 04 — Collection guides */}
      <section id="collections" className="section section--champagne shop-products" aria-labelledby="products-title">
        <div className="container">
          <header className="section-head section-head--split" data-reveal>
            <div>
              <Eyebrow>The Collection</Eyebrow>
              <h2 id="products-title" className="display display--lg">
                The collection <em className="display__italic">lookbook.</em>
              </h2>
            </div>
            <div className="shop-filter-wrap">
              <p className="section-head__text">
                Each edit explains what belongs in the category, how it supports your routine,
                and when a consultation is the better next step.
              </p>
              <div className="shop-filters" aria-label="Filter the collection">
                {["All", "Daily Skincare Essentials", "Sunscreen", "Professional Skincare", "Prescription Skincare", "Hair Restoration", "Beauty & Wellness Favorites"].map((f) => (
                  <button
                    key={f}
                    type="button"
                    className={`shop-filter-btn ${selectedFilter === f ? "is-active" : ""}`}
                    onClick={() => setSelectedFilter(f)}
                  >
                    {f === "Daily Skincare Essentials" ? "Daily" : f === "Professional Skincare" ? "Professional" : f === "Prescription Skincare" ? "Prescription" : f === "Beauty & Wellness Favorites" ? "Wellness" : f}
                  </button>
                ))}
              </div>
            </div>
          </header>

          <div className="product-grid">
            {visibleProducts.map((item) => (
              <article key={item.id} className="product-card" data-reveal>
                <div className="product-card__media">
                  <img
                    src={item.image}
                    alt={item.alt}
                    width={900}
                    height={900}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="product-card__badge">{item.label}</span>
                </div>
                <div className="product-card__body">
                  <span className="product-card__cat">{item.collection}</span>
                  <h3 className="display display--sm product-card__title">{item.name}</h3>
                  <p className="product-card__desc">{item.description}</p>
                  <ul className="product-card__points">
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <div className="product-card__footer">
                    <TextLink href={item.ctaHref} tone="olive">
                      {item.ctaLabel}
                    </TextLink>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 05 — Prescription Skincare & Hair Restoration */}
      <section className="section section--ivory shop-medical" aria-labelledby="medical-title">
        <div className="container shop-medical__grid">
          <div className="shop-medical__lead" data-reveal>
            <Eyebrow>Beyond Retail</Eyebrow>
            <h2 id="medical-title" className="display display--lg">
              Personalized care starts <em className="display__italic">with a conversation.</em>
            </h2>
            <p>
              Prescription skincare and prescription hair restoration are not ordinary retail
              products. Both require appropriate medical evaluation and approval from an authorized
              prescribing provider before any treatment is recommended.
            </p>
            <p className="shop-medical__note">
              Capri Wagenti, BSN, RN, is a registered nurse and Family Nurse Practitioner student —
              not an independent prescribing practitioner.
            </p>
          </div>
          <div className="shop-medical__links" data-reveal>
            <PathwayLinks
              links={[
                {
                  label: "Prescription Skincare Consultation",
                  href: ROUTES.skincare,
                  desc: "Personalized pathways for acne, pigmentation, melasma, fine lines, and texture.",
                },
                {
                  label: "Hair Restoration Consultation",
                  href: ROUTES.hair,
                  desc: "Thoughtful, gender-inclusive consultation pathways for women and men.",
                },
              ]}
            />
          </div>
        </div>
      </section>

      {/* 06 — Personal Favorites */}
      <section className="section section--ivory shop-personal" aria-labelledby="personal-title">
        <div className="container shop-personal__grid">
          <figure className="shop-personal__media" data-reveal>
            <img
              src="/images/refined/shop-personal.jpg"
              alt="Minimalist olive-green skincare tube photographed flat on textured warm champagne and espresso paper"
              width={1600}
              height={2271}
              loading="lazy"
              decoding="async"
              style={{ objectPosition: "50% 50%" }}
            />
          </figure>
          <div className="shop-personal__copy" data-reveal>
            <Eyebrow>Editor&apos;s Note</Eyebrow>
            <h2 id="personal-title" className="display display--lg">
              A little of <em className="display__italic">what I love.</em>
            </h2>
            <p>
              The same lens Capri brings to her aesthetic practice guides this page: thoughtful
              formulation, skin barrier respect, and routines that feel calm and sustainable in
              everyday life.
            </p>
            <p className="shop-personal__placeholder">
              If you're unsure where your skin fits, bring your current routine to a consultation.
              Simplifying what you already own is often the most effective first step.
            </p>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <EditorialCta
        eyebrow="Personalized Care"
        title={
          <>
            Find what feels
            <br />
            <em className="display__italic">right for you.</em>
          </>
        }
        text="Explore in-clinic skin health services or discuss your current routine in a virtual consultation."
        image="/images/refined/shop-closing.jpg"
        imageAlt="Amber glass dropper bottle with blank ivory label resting against warm desert sandstone and weathered wood"
        imagePosition="50% 52%"
        primaryHref={ROUTES.services}
        primaryLabel="Explore Aesthetic Services"
        secondaryHref={ROUTES.booking}
        secondaryLabel="Book With Capri"
      />
    </>
  );
}
