import { Accordion, Eyebrow } from "../components/ui";
import { faqs } from "../data/site";

/**
 * Section 11 — Frequently Asked Questions
 * Minimal, editorial consultation guide with sticky left header and
 * smooth accessible accordion on the right.
 */
export function Faq() {
  return (
    <section id="faq" className="section section--champagne faq" aria-labelledby="faq-title">
      <div className="container faq__grid">
        <header className="faq__head" data-reveal>
          <Eyebrow>Before Your Visit</Eyebrow>
          <h2 id="faq-title" className="display display--lg">
            A few things
            <br />
            <em className="display__italic">worth knowing.</em>
          </h2>
          <p>
            A thoughtful experience begins with feeling informed and comfortable. Have a specific
            question? Reach out below and Capri will be glad to guide you.
          </p>
        </header>

        <div className="faq__body" data-reveal>
          <Accordion
            items={faqs.map((f, i) => ({
              id: `faq-${i + 1}`,
              kicker: String(i + 1).padStart(2, "0"),
              question: f.q,
              answer: <p>{f.a}</p>,
            }))}
            defaultOpen={0}
            variant="faq"
          />
        </div>
      </div>
    </section>
  );
}
