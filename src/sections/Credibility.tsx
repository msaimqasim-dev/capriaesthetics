import { principles } from "../data/site";

/**
 * Section 06 — Artistry Meets Science
 * Compact dark-olive editorial credibility band: large serif statement on the
 * left, four concise fine-ruled pillars on the right. No cards, no icons, no
 * invented statistics.
 */
export function Credibility() {
  return (
    <section
      className="section section--olive credibility"
      aria-labelledby="credibility-title"
    >
      <div className="container credibility__grid">
        <div className="credibility__lead" data-reveal>
          <h2 id="credibility-title" className="display display--lg">
            The art of aesthetics.
            <br />
            <em className="display__italic">The science of care.</em>
          </h2>
          <p className="credibility__note">
            Every consultation brings together clinical judgment, anatomical understanding, and
            thoughtful restraint for women and men alike.
          </p>
        </div>

        <ol className="credibility__list" data-reveal>
          {principles.map((p) => (
            <li key={p.n} className="credibility__item">
              <span className="credibility__num" aria-hidden="true">
                {p.n}
              </span>
              <div>
                <h3 className="credibility__heading">{p.title}.</h3>
                <p>{p.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
