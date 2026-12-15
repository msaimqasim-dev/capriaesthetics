import { useState } from "react";
import { Button, Eyebrow, TextLink } from "../components/ui";
import { EditorialCta } from "../components/inner";
import { handleNavClick, ROUTES } from "../lib/router";
import { site } from "../data/site";

/* ------------------------------------------------------------------
 * Phase 3 — Page 01: The Aesthetic Edit (/the-aesthetic-edit)
 * Luxury beauty & skincare magazine editorial experience.
 * ------------------------------------------------------------------ */

const CATEGORIES = [
  "All Stories",
  "Injectables & Facial Balancing",
  "Skin Health & Skincare",
  "Regenerative Aesthetics",
  "Hair Restoration",
  "Laser & Skin Rejuvenation",
  "Concierge Aesthetics",
  "Beauty & Graceful Aging",
] as const;

type Category = (typeof CATEGORIES)[number];

interface ArticlePreview {
  id: string;
  category: Exclude<Category, "All Stories">;
  title: string;
  excerpt: string;
  image: string;
  alt: string;
  layout: "wide" | "tall" | "square" | "standard";
  summary: string;
  topicHref: string;
  topicLabel: string;
}

const FEATURED_ARTICLE: ArticlePreview = {
  id: "neurotoxins-vs-fillers",
  category: "Injectables & Facial Balancing",
  title: "Neurotoxins vs. Dermal Fillers: Understanding the Difference",
  excerpt:
    "Explore how these two popular aesthetic treatment categories differ, what they are designed to address, and why individualized treatment planning matters.",
  image: "/images/refined/edit-featured.jpg",
  alt: "Editorial portrait of a woman alongside a black-gloved aesthetic practitioner holding a fine syringe in a clean neutral studio",
  layout: "wide",
  summary:
    `Neurotoxins and dermal fillers are often discussed together, but they do very different work. Neurotoxin treatments temporarily relax the muscles that fold the skin when you frown, squint, or raise your brows, which is why they're considered for forehead lines, frown lines, and crow's feet. Dermal fillers don't affect movement at all; they restore volume and support structure in areas such as the cheeks, chin, jawline, and lips.

That distinction matters because the right choice depends on what's actually creating a line or a loss of definition. A crease caused by repeated movement won't be solved by adding volume, and a face that has lost fullness won't look restored by relaxing muscles. Many individualized plans use both, carefully sequenced, while plenty of people need only one — or neither yet.

A consultation is where that judgment happens. Capri assesses how your face moves, how your proportions relate to one another, and what you'd like to preserve before recommending anything. Suitability, risks, and realistic longevity are part of the same conversation.`,
    topicHref: ROUTES.neurotoxins,
    topicLabel: "Neurotoxins & Wrinkle Relaxation",
};

const ARTICLES: ArticlePreview[] = [
  {
    id: "first-neurotoxin",
    category: "Injectables & Facial Balancing",
    title: "Your First Neurotoxin Appointment: What to Expect",
    excerpt:
      "A calm overview of consultation conversations, facial movement assessment, and thoughtful follow-up planning.",
    image: "/images/refined/edit-first-neuro.jpg",
    alt: "Woman observing her natural expression in a round mirror beside an amber glass skincare bottle",
    layout: "wide",
    summary:
      `A first neurotoxin appointment begins with conversation rather than a syringe. Capri reviews your goals, medical history, and medications, then studies how your brows, forehead, and eyes move together. That movement — not a standard number of units — determines where treatment belongs and how conservative the first plan should be.

The treatment itself is brief, and most people return to their day immediately. Softening usually becomes noticeable within several days, with the full effect typically assessed around two weeks. A follow-up at that point lets small refinements be judged fairly instead of guessed at.

Starting conservatively is deliberate. It's far easier to add a touch more at review than to wait out more relaxation than you wanted, and natural expression is always the goal.`,
    topicHref: ROUTES.neurotoxins,
    topicLabel: "Neurotoxins & Wrinkle Relaxation",
  },
  {
    id: "facial-balancing",
    category: "Injectables & Facial Balancing",
    title: "Facial Balancing: Understanding Facial Harmony",
    excerpt:
      "Why looking at proportions as a whole creates quieter, more individualized enhancements than focusing on one feature alone.",
    image: "/images/phase3/edit-art-2.jpg",
    alt: "Graceful side profile portrait in warm neutral studio lighting highlighting natural facial proportions",
    layout: "tall",
    summary:
      `Facial balancing starts from a simple observation: no feature exists on its own. Chin projection changes how lips read in profile, cheek support changes how the jawline falls, and small shifts in one area can make the whole face look more like itself.

That's why Capri assesses proportion before recommending any single treatment. Sometimes the most effective plan involves modest, staged restoration across more than one area. Sometimes it involves doing less than you expected, or waiting until skin quality has been addressed first.

The point is never a template face. Your features don't require correction — thoughtful planning simply helps them sit in quieter harmony with one another.`,
    topicHref: ROUTES.fillers,
    topicLabel: "Dermal Fillers & Facial Balancing",
  },
  {
    id: "biostimulators-collagen",
    category: "Regenerative Aesthetics",
    title: "Biostimulators and the Science of Collagen",
    excerpt:
      "An introduction to gradual collagen support and why regenerative treatments operate on a different timeline than filler.",
    image: "/images/phase3/edit-art-3.jpg",
    alt: "Close-up of manicured hands holding a glass dropper over an olive-tinted serum bottle",
    layout: "standard",
    summary:
      `Collagen gives skin its firmness and resilience, and we produce less of it every year. Regenerative treatments are built around encouraging your own tissue to work better over time, which makes them fundamentally different from filler that adds volume the moment it's placed.

Because collagen takes time to form, change is gradual and often planned as a series with review points along the way. Skin quality, firmness, and overall freshness tend to improve cumulatively rather than dramatically.

That patience suits people who prefer subtle, long-term skin rejuvenation in Arizona over immediate transformation. Whether regenerative care belongs in your plan depends on your skin, your timeline, and an individual assessment.`,
    topicHref: ROUTES.biostimulators,
    topicLabel: "Biostimulators & Regenerative Aesthetics",
  },
  {
    id: "rx-vs-otc",
    category: "Skin Health & Skincare",
    title: "Prescription Skincare vs. Over-the-Counter Products",
    excerpt:
      "Understanding when a thoughtfully built daily routine is enough — and when medical evaluation may open additional options.",
    image: "/images/refined/edit-rx-otc.jpg",
    alt: "Minimalist row of amber apothecary glass bottles arranged against a soft warm beige backdrop",
    layout: "standard",
    summary:
      `A thoughtful over-the-counter routine can accomplish a great deal: gentle cleansing, barrier support, consistent sun protection, and well-chosen actives handle most of what healthy skin needs day to day. Prescription skincare becomes relevant when a concern needs ingredients, strengths, or supervision that a shelf can't offer.

Persistent acne, melasma, and stubborn pigmentation often fall into that second category. Prescription options also carry more responsibility, which is why they require medical evaluation and approval from an authorized prescribing provider rather than a product recommendation.

The most useful question isn't which shelf is better. It's what your skin is actually dealing with, and how much routine you'll realistically maintain.`,
    topicHref: ROUTES.skincare,
    topicLabel: "Prescription Skincare",
  },
  {
    id: "understanding-ingredients",
    category: "Skin Health & Skincare",
    title: "Understanding Ingredients in Your Skincare Routine",
    excerpt:
      "Moving past crowded shelves to understand barrier support, daily sun protection, and purposeful formulation.",
    image: "/images/phase3/edit-art-5.jpg",
    alt: "Top view of a minimalist amber dropper bottle resting on warm neutral paper in soft sunlight",
    layout: "square",
    summary:
      `Most effective routines are shorter than people expect. A gentle cleanser, a moisturizer that supports your barrier, daily broad-spectrum sun protection, and one or two targeted actives will usually outperform a crowded shelf of overlapping serums.

Ingredient lists become easier to read once you know the jobs: humectants draw in water, emollients soften, retinoids encourage cell turnover, and antioxidants help defend against environmental stress. Concentration matters less than consistency and tolerance.

In Scottsdale and Phoenix, sun protection deserves the most attention of all. It's the quiet product that protects every other investment you make in your skin.`,
    topicHref: ROUTES.skinHealth,
    topicLabel: "Advanced Skin Health",
  },
  {
    id: "acne-pigmentation",
    category: "Skin Health & Skincare",
    title: "Understanding Acne and Pigmentation",
    excerpt:
      "Why breakouts and uneven tone often require patience, sun awareness, and a personalized clinical plan.",
    image: "/images/phase3/edit-hero.jpg",
    alt: "Editorial studio portrait showcasing luminous natural skin and minimal makeup in warm bronze light",
    layout: "tall",
    summary:
      `Acne and pigmentation each test patience in their own way. Breakouts respond to steady, gentle management rather than aggressive scrubbing, while pigment — especially melasma — reacts to sun, heat, and hormones as much as to any product you apply.

In Arizona, that makes daily sun protection and realistic pacing essential. Pigment is managed rather than promised away, and treatments chosen without regard to season or skin tone can make uneven tone worse instead of better.

A personalized plan considers your history, sensitivities, and current routine before layering professional treatments or prescription options evaluated by an appropriate provider.`,
    topicHref: ROUTES.skinHealth,
    topicLabel: "Advanced Skin Health",
  },
  {
    id: "hair-restoration-options",
    category: "Hair Restoration",
    title: "Hair Restoration: Understanding Your Options",
    excerpt:
      "A respectful, gender-inclusive introduction to hair thinning conversations and medically evaluated pathways.",
    image: "/images/refined/edit-hair.jpg",
    alt: "Profile portrait of a woman with long, glossy dark hair photographed in warm golden light",
    layout: "wide",
    summary:
      `Hair thinning rarely has a single cause. Genetics, hormones, stress, nutrition, medications, and scalp health can all play a part, and women and men often notice the change in different patterns — a widening part, a shifting hairline, or simply less fullness in photographs.

Because causes differ, evaluation matters more than any product. A consultation reviews when you noticed changes, what you've already tried, and whether medically evaluated treatment, supportive scalp care, or referral to another specialist makes the most sense.

Hair grows slowly, so honest timelines are measured in months. Anyone promising a dramatic transformation in weeks isn't describing how hair actually behaves.`,
    topicHref: ROUTES.hair,
    topicLabel: "Hair Restoration",
  },
  {
    id: "laser-skin-rejuvenation",
    category: "Laser & Skin Rejuvenation",
    title: "Laser Treatments and Skin Rejuvenation",
    excerpt:
      "How laser, IPL, and radiofrequency differ — and why skin tone and timing shape every safe recommendation.",
    image: "/images/refined/edit-laser.jpg",
    alt: "A gloved practitioner uses a laser handpiece on a patient's neck in a clinic",
    layout: "standard",
    summary:
      `Laser, IPL, and radiofrequency are often grouped together, but they use different energy and treat different concerns. Laser delivers focused light, IPL uses broad-spectrum light, and radiofrequency heats tissue electrically — each with its own suitability rules for skin tone and pigmentation.

In Phoenix and Scottsdale, timing matters just as much. Recent tanning, melasma history, and certain medications can mean waiting is the safer recommendation, even when a device would otherwise be appropriate.

Recovery also varies, from a day of redness to a proper week of healing. You'll know which applies to you before you commit to anything.`,
    topicHref: ROUTES.laser,
    topicLabel: "Laser & Energy-Based Treatments",
  },
  {
    id: "preventative-aesthetics",
    category: "Beauty & Graceful Aging",
    title: "Preventative Aesthetics and Graceful Aging",
    excerpt:
      "Reframing aesthetic care as thoughtful long-term stewardship of your skin and features, rather than chasing perfection.",
    image: "/images/phase3/edit-art-9.jpg",
    alt: "Editorial studio portrait of a woman in warm taupe attire against a soft golden-beige backdrop",
    layout: "tall",
    summary:
      `Preventative aesthetics is best understood as stewardship rather than urgency. Skin health habits, sun protection, and occasional professional treatments do more over a decade than any single dramatic intervention.

For younger patients, that often means doing very little: a coherent routine, honest guidance about what's worth ignoring, and treatment only where assessment shows a clear benefit. Graceful aging isn't the absence of change — it's change that still looks like you.

Capri's role in that long view is partly clinical and partly editorial: helping you invest where it matters and skip what doesn't.`,
    topicHref: ROUTES.services,
    topicLabel: "Personalized Aesthetic Care",
  },
  {
    id: "art-of-natural-results",
    category: "Concierge Aesthetics",
    title: "The Art of Natural-Looking Aesthetic Enhancements",
    excerpt:
      "Inside the philosophy of restraint: honoring individuality whether you visit the clinic or connect through a private experience.",
    image: "/images/phase3/edit-art-10.jpg",
    alt: "Editorial close-up portrait of a woman resting hands gracefully near her face in soft studio light",
    layout: "square",
    summary:
      `Natural-looking results are rarely the product of a single treatment. They come from restraint — assessing movement and proportion together, staging changes, reviewing healed results, and being willing to recommend less.

That philosophy travels with Capri whether you're in the clinic in Scottsdale, connecting virtually, or sharing a private aesthetic experience with friends. Individual assessment doesn't change with the setting, and neither does the standard for honesty about what's possible.

Enhance, never overpower. It's a short phrase, but it's the whole practice in miniature.`,
    topicHref: ROUTES.concierge,
    topicLabel: "Concierge Aesthetics",
  },
];

export function AestheticEditPage() {
  const [activeCategory, setActiveCategory] = useState<Category>("All Stories");
  const [selectedArticle, setSelectedArticle] = useState<ArticlePreview | null>(null);

  const filtered =
    activeCategory === "All Stories"
      ? ARTICLES
      : ARTICLES.filter((a) => a.category === activeCategory);

  return (
    <>
      {/* 01 — Editorial Magazine Hero */}
      <section className="edit-hero" aria-labelledby="edit-hero-title">
        <div className="container">
          <div className="edit-hero__masthead" data-reveal>
            <Eyebrow>The Capri Journal</Eyebrow>
            <h1 id="edit-hero-title" className="display edit-hero__title">
              The Aesthetic <em className="display__italic">Edit.</em>
            </h1>
            <p className="edit-hero__desc">
              Thoughtful perspectives on aesthetics, skin health, beauty and the science behind
              feeling confident in your own skin.
            </p>
          </div>
          <figure className="edit-hero__media" data-reveal>
            <img
              src="/images/phase3/edit-art-6.jpg"
              alt="Intimate close-up editorial beauty portrait celebrating luminous natural skin texture against a warm ivory backdrop"
              width={1400}
              height={933}
              decoding="async"
              style={{ objectPosition: "50% 30%" }}
            />
            <figcaption className="edit-hero__caption">
              <span>Aesthetic Education & Skin Health</span>
              <span>Scottsdale &amp; Phoenix, Arizona</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 02 — Featured Article */}
      <section className="section section--champagne edit-featured" aria-labelledby="featured-title">
        <div className="container">
          <article className="featured-story" data-reveal>
            <figure className="featured-story__media">
              <img
                src={FEATURED_ARTICLE.image}
                alt={FEATURED_ARTICLE.alt}
                width={1200}
                height={900}
                loading="lazy"
                decoding="async"
              />
            </figure>
            <div className="featured-story__copy">
              <div className="featured-story__meta">
                <span className="featured-story__badge">Featured Story</span>
                <span>{FEATURED_ARTICLE.category}</span>
              </div>
              <h2 id="featured-title" className="display display--lg">
                {FEATURED_ARTICLE.title}
              </h2>
              <p className="featured-story__excerpt">{FEATURED_ARTICLE.excerpt}</p>
              <div className="featured-story__actions">
                <button
                  type="button"
                  className="btn btn--light"
                  onClick={() => setSelectedArticle(FEATURED_ARTICLE)}
                >
                  <span>Read Article</span>
                  <span className="btn__arrow" aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* 03 — Explore Categories */}
      <section className="section section--ivory edit-categories" aria-labelledby="categories-title">
        <div className="container">
          <header className="edit-categories__head" data-reveal>
            <Eyebrow>Explore Categories</Eyebrow>
            <h2 id="categories-title" className="display display--md">
              Topics, thoughtfully edited.
            </h2>
          </header>
          <div className="edit-categories__nav" role="tablist" aria-label="Article categories">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`edit-cat-link ${active ? "is-active" : ""}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 04 — Latest Articles (Varied Magazine Layout) */}
      <section className="section section--ivory edit-articles" aria-labelledby="latest-title">
        <div className="container">
          <header className="section-head section-head--split" data-reveal>
            <div>
              <Eyebrow>Latest Articles</Eyebrow>
              <h2 id="latest-title" className="display display--lg">
                {activeCategory === "All Stories" ? (
                  <>From the <em className="display__italic">journal.</em></>
                ) : (
                  <>{activeCategory}</>
                )}
              </h2>
            </div>
            <p className="section-head__text">
              Education from an aesthetic nurse injector in Scottsdale and Phoenix — clear
              explanations of injectables, skin health, and the decisions behind natural-looking care.
            </p>
          </header>

          <div
            className={`edit-grid ${
              activeCategory === "All Stories" ? "edit-grid--editorial" : "edit-grid--filtered"
            }`}
          >
            {filtered.map((article, idx) => (
              <article
                key={article.id}
                className={`edit-card edit-card--${article.layout} ${
                  activeCategory === "All Stories" ? `edit-card--pos-${idx}` : ""
                }`}
                data-reveal
              >
                <button
                  type="button"
                  className="edit-card__media"
                  onClick={() => setSelectedArticle(article)}
                  aria-label={`Read ${article.title}`}
                >
                  <img
                    src={article.image}
                    alt={article.alt}
                    width={1000}
                    height={750}
                    loading="lazy"
                    decoding="async"
                  />
                </button>
                <div className="edit-card__body">
                  <div className="edit-card__meta">
                    <span>{article.category}</span>
                  </div>
                  <h3 className="display display--sm edit-card__title">
                    <button
                      type="button"
                      className="edit-card__title-btn"
                      onClick={() => setSelectedArticle(article)}
                    >
                      {article.title}
                    </button>
                  </h3>
                  <p className="edit-card__excerpt">{article.excerpt}</p>
                  <button
                    type="button"
                    className="textlink textlink--olive"
                    onClick={() => setSelectedArticle(article)}
                  >
                    <span>Read More</span>
                    <span className="textlink__arrow" aria-hidden="true">→</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 05 — Instagram Meets Editorial */}
      <section className="section section--olive edit-feed" aria-labelledby="feed-title">
        <div className="container edit-feed__grid">
          <div className="edit-feed__copy" data-reveal>
            <Eyebrow tone="champagne">Instagram Meets Editorial</Eyebrow>
            <h2 id="feed-title" className="display display--xl edit-feed__title">
              From the feed
              <br />
              <em className="display__italic">to the edit.</em>
            </h2>
            <p className="edit-feed__text">
              Thoughtful conversations about aesthetics, skincare and beauty, explored beyond the
              scroll.
            </p>
            <p className="edit-feed__sub">
              Where short educational notes spark curiosity on Instagram, The Aesthetic Edit offers
              a quieter space for nuance, context, and longer-form perspective.
            </p>
            <div className="edit-feed__actions">
              <Button href={site.instagram.url} variant="dark" external arrow="diag">
                Follow {site.instagram.handle}
              </Button>
            </div>
          </div>

          <div className="edit-feed__collage" data-reveal>
            <figure className="edit-feed__shot edit-feed__shot--1">
              <img
                src="/images/phase3/edit-ig-2.jpg"
                alt="Editorial studio portrait of a woman resting her fingertips against soft, natural skin on a warm taupe background"
                width={1400}
                height={934}
                loading="lazy"
                decoding="async"
                style={{ objectPosition: "50% 22%" }}
              />
            </figure>
            <figure className="edit-feed__shot edit-feed__shot--2">
              <img
                src="/images/phase2/mature-elegant.jpg"
                alt="Poised portrait of a mature woman in warm champagne tones celebrating graceful aging"
                width={1400}
                height={2100}
                loading="lazy"
                decoding="async"
                style={{ objectPosition: "50% 58%" }}
              />
            </figure>
            <figure className="edit-feed__shot edit-feed__shot--3">
              <img
                src="/images/refined/edit-ig-man.jpg"
                alt="Sepia-ivory editorial side profile portrait of a man in a minimalist cream shirt"
                width={1600}
                height={2400}
                loading="lazy"
                decoding="async"
                style={{ objectPosition: "50% 46%" }}
              />
            </figure>
          </div>
        </div>
      </section>

      {/* 06 — Closing CTA */}
      <EditorialCta
        eyebrow="Continue Exploring"
        title={
          <>
            Stay curious about
            <br />
            <em className="display__italic">your skin.</em>
          </>
        }
        text="Explore thoughtful perspectives on aesthetics, personalized care and the science of feeling confident."
        image="/images/refined/edit-closing.jpg"
        imageAlt="Dramatic low-light close-up portrait of a woman bathed in warm golden-hour sunlight"
        imagePosition="50% 28%"
        primaryHref={ROUTES.services}
        primaryLabel="Explore Services"
        secondaryHref={ROUTES.booking}
        secondaryLabel="Book With Capri"
      />

      {/* Article reader */}
      {selectedArticle && (
        <div
          className="article-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedArticle(null);
          }}
        >
          <div className="article-modal__panel">
            <button
              type="button"
              className="article-modal__close"
              aria-label="Close article"
              onClick={() => setSelectedArticle(null)}
            >
              Close ×
            </button>
            <figure className="article-modal__media">
              <img src={selectedArticle.image} alt={selectedArticle.alt} />
            </figure>
            <div className="article-modal__content">
              <p className="eyebrow eyebrow--olive">{selectedArticle.category}</p>
              <h2 id="article-modal-title" className="display display--md">
                {selectedArticle.title}
              </h2>
              <p className="article-modal__excerpt">{selectedArticle.excerpt}</p>
              {selectedArticle.summary.split("\n\n").map((para) => (
                <p key={para.slice(0, 32)} className="article-modal__para">{para}</p>
              ))}
              <div className="article-modal__actions">
                <a
                  href={selectedArticle.topicHref}
                  className="btn btn--light"
                  onClick={(e) => {
                    setSelectedArticle(null);
                    handleNavClick(e, selectedArticle.topicHref);
                  }}
                >
                  <span>{selectedArticle.topicLabel}</span>
                  <span className="btn__arrow" aria-hidden="true">→</span>
                </a>
                <TextLink
                  href={ROUTES.booking}
                  onClick={() => setSelectedArticle(null)}
                >
                  Book With Capri
                </TextLink>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
