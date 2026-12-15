import { TextLink } from "../components/ui";
import { ROUTES } from "../lib/router";
import { journal, sections, shop } from "../data/site";

/**
 * Section 10 — Beyond the Appointment
 * Compact, configurable two-panel lifestyle preview uniting The Aesthetic Edit
 * and Shop My Favorites with distinct authentic photography and zero dead links.
 */
export function Editorial() {
  const showJournal = sections.showJournalPreview;
  const showShop = sections.showShopFavorites;
  if (!showJournal && !showShop) return null;

  const single = showJournal !== showShop;

  return (
    <section
      id="beyond"
      className="section section--ivory editorial"
      aria-labelledby="editorial-title"
    >
      <div className="container">
        <header className="section-head section-head--centered" data-reveal>
          <h2 id="editorial-title" className="display display--lg">
            Beyond the appointment.
          </h2>
          <p className="section-head__text section-head__text--center">
            A thoughtful perspective on aesthetic education, skin health, and the everyday
            essentials that complement a considered self-care routine.
          </p>
        </header>

        <div className={`editorial__grid ${single ? "editorial__grid--single" : ""}`}>
          {showJournal && (
            <article id="journal" className="editorial-panel" data-reveal>
              <div className="editorial-panel__media">
                <img
                  src={journal.image}
                  alt={journal.imageAlt}
                  width={journal.imageWidth}
                  height={journal.imageHeight}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="editorial-panel__body">
                <div className="editorial-panel__meta">
                  <span>Editorial Journal</span>
                  <span>Education & Perspective</span>
                </div>
                <h3 className="display display--md">The Aesthetic Edit</h3>
                <p>{journal.description}</p>
                <ul className="editorial-panel__topics" aria-label="Recent journal topics">
                  {journal.plannedTopics.map((topic) => (
                    <li key={topic}>{topic}</li>
                  ))}
                </ul>
                <div className="editorial-panel__actions">
                  <TextLink href={ROUTES.edit} tone="olive">
                    Explore The Aesthetic Edit
                  </TextLink>
                </div>
              </div>
            </article>
          )}

          {showShop && (
            <article id="favorites" className="editorial-panel" data-reveal>
              <div className="editorial-panel__media">
                <img
                  src={shop.image}
                  alt={shop.imageAlt}
                  width={shop.imageWidth}
                  height={shop.imageHeight}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="editorial-panel__body">
                <div className="editorial-panel__meta">
                  <span>Curated Essentials</span>
                  <span>Skincare & Wellness</span>
                </div>
                <h3 className="display display--md">Shop My Favorites</h3>
                <p>{shop.description}</p>
                <p className="editorial-panel__cats">
                  {shop.categories.join("  ·  ")}
                </p>
                <div className="editorial-panel__actions">
                  <TextLink href={ROUTES.shop} tone="olive">
                    Explore Shop My Favorites
                  </TextLink>
                </div>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
