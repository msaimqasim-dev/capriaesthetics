import { Button } from "./ui";
import { contact, sections, site } from "../data/site";

const legalPending = [
  "Privacy Policy",
  "Website Terms",
  "Medical Disclaimer",
  "Affiliate Disclosure",
];

/**
 * Section 13 — Signature Closing Moment & Editorial Wordmark Footer
 * Returns to authentic dark reflective water with subtle lightweight shimmer
 * (no secondary WebGL context), anchored by an oversized CAPRI wordmark.
 */
export function Footer() {
  const exploreLinks = [
    ...(sections.meetCapri ? [{ label: "Meet Capri", href: "#meet-capri" }] : []),
    ...(sections.treatments ? [{ label: "In-Clinic Aesthetics", href: "#in-clinic" }] : []),
    ...(sections.concierge ? [{ label: "Concierge Experiences", href: "#concierge" }] : []),
    ...(sections.showJournalPreview ? [{ label: "The Aesthetic Edit", href: "#journal" }] : []),
    ...(sections.showShopFavorites ? [{ label: "Shop My Favorites", href: "#favorites" }] : []),
  ];

  const appointmentLinks = [
    ...(sections.booking ? [{ label: "Booking Pathways", href: "#booking" }] : []),
    ...(sections.concierge ? [{ label: "Private Events", href: "#private-events" }] : []),
    ...(sections.faq ? [{ label: "Before Your Visit", href: "#faq" }] : []),
    ...(sections.contact ? [{ label: "Let's Connect", href: "#contact" }] : []),
  ];

  return (
    <div className="closing-wrap">
      {sections.closingCta && (
        <section className="closing" aria-labelledby="closing-title">
          <img
            className="closing__img"
            src="/images/editorial/closing-water.webp"
            alt=""
            aria-hidden="true"
            width={1800}
            height={900}
            loading="lazy"
            decoding="async"
          />
          <div className="closing__shimmer" aria-hidden="true" />
          <div className="closing__shade" aria-hidden="true" />
          <div className="container closing__inner" data-reveal>
            <h2 id="closing-title" className="display display--xl closing__title">
              Beauty begins <em className="display__italic">with you.</em>
            </h2>
            <p className="closing__statement">{site.brandStatement}</p>
            <div className="closing__cta">
              <Button href="#booking" variant="dark">
                Book With Capri
              </Button>
            </div>
          </div>
        </section>
      )}

      <footer className="site-footer">
        <div className="container">
          <div className="footer__wordmark">
            <a href="#top" className="footer__wordmark-link" aria-label="Capri Aesthetics, return to top">
              <img className="footer__logo" src="/capri-logo.svg" alt="" />
            </a>
            <p className="footer__wordmark-tag">{site.slogan}</p>
          </div>

          <div className="footer__grid">
            <div className="footer__intro">
              <p>{site.tagline}</p>
              <p className="footer__area">Scottsdale &amp; Phoenix, Arizona</p>
            </div>

            <nav aria-label="Footer: explore">
              <h2 className="footer__title">Explore</h2>
              <ul>
                {exploreLinks.map((l) => (
                  <li key={l.label}>
                    <a href={l.href}>{l.label}</a>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Footer: appointments">
              <h2 className="footer__title">Appointments</h2>
              <ul>
                {appointmentLinks.map((l) => (
                  <li key={l.label}>
                    <a href={l.href}>{l.label}</a>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h2 className="footer__title">Connect</h2>
              <ul className="footer__contact">
                <li>
                  <a href={site.instagram.url} target="_blank" rel="noopener noreferrer">
                    Instagram {site.instagram.handle} ↗
                  </a>
                </li>
                {contact.email && (
                  <li>
                    <a href={`mailto:${contact.email}`}>{contact.email}</a>
                  </li>
                )}
                {contact.phone && (
                  <li>
                    <a href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`}>{contact.phone}</a>
                  </li>
                )}
              </ul>
            </div>
          </div>

          <p className="footer__disclosure">
            Capri Wagenti, BSN, RN, is a registered nurse. Medical aesthetic and prescription
            treatments are subject to appropriate clinical oversight, individual assessment, and
            authorized prescribing provider approval where applicable.
          </p>

          <div className="footer__bottom">
            <p>© {new Date().getFullYear()} Capri Aesthetics. All rights reserved.</p>
            <ul aria-label="Legal policies pending publication">
              {legalPending.map((label) => (
                <li key={label}>
                  <span className="footer__pending-item">{label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
