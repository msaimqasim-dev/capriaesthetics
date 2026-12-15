import { Button } from "./ui";
import { handleNavClick, ROUTES } from "../lib/router";
import { contact, sections, site } from "../data/site";


/**
 * Section 13 — Signature Closing Moment & Editorial Wordmark Footer
 * Returns to authentic dark reflective water with subtle lightweight shimmer
 * (no secondary WebGL context), anchored by an oversized CAPRI wordmark.
 */
export function Footer({ showClosing = true }: { showClosing?: boolean }) {
  const exploreLinks = [
    { label: "Meet Capri", href: ROUTES.meetCapri },
    { label: "All Services", href: ROUTES.services },
    { label: "In-Clinic Aesthetics", href: ROUTES.inClinic },
    { label: "Concierge Aesthetics", href: ROUTES.concierge },
    ...(sections.showJournalPreview ? [{ label: "The Aesthetic Edit", href: ROUTES.edit }] : []),
    ...(sections.showShopFavorites ? [{ label: "Shop My Favorites", href: ROUTES.shop }] : []),
  ];

  const appointmentLinks = [
    { label: "Booking Pathways", href: ROUTES.booking },
    { label: "Private Events", href: ROUTES.events },
    ...(sections.faq ? [{ label: "Before Your Visit", href: "/#faq" }] : []),
    ...(sections.contact ? [{ label: "Let's Connect", href: ROUTES.connect }] : []),
  ];

  const servicesLinks = [
    { label: "Prescription Skincare", href: ROUTES.skincare },
    { label: "Hair Restoration", href: ROUTES.hair },
    { label: "Virtual Consultations", href: ROUTES.virtual },
  ];

  return (
    <div className="closing-wrap">
      {showClosing && sections.closingCta && (
        <section className="closing" aria-labelledby="closing-title">
          <img
            className="closing__img"
            src="/images/refined/footer-closing.jpg"
            alt=""
            aria-hidden="true"
            width={1600}
            height={1067}
            loading="lazy"
            decoding="async"
            style={{ objectPosition: "50% 24%" }}
          />
          <div className="closing__shade" aria-hidden="true" />
          <div className="closing__inner" data-reveal>
            <h2 id="closing-title" className="display display--xl closing__title">
              Beauty begins <em className="display__italic">with you.</em>
            </h2>
            <p className="closing__statement">{site.brandStatement}</p>
            <div className="closing__cta">
              <Button href={ROUTES.booking} variant="dark">
                Book With Capri
              </Button>
            </div>
          </div>
        </section>
      )}

      <footer className="site-footer">
        <div className="container">
          <div className="footer__wordmark">
            <a
              href="/"
              className="footer__wordmark-link"
              aria-label="Capri Aesthetics, return to home"
              onClick={(e) => handleNavClick(e, "/")}
            >
              <img className="footer__logo" src="/capri-logo.svg" alt="" />
            </a>
            <p className="footer__wordmark-tag">{site.slogan}</p>
          </div>

          <div className="footer__grid">
            <div className="footer__intro">
              <p>{site.tagline}</p>
              <p className="footer__area">Scottsdale &amp; Phoenix, Arizona</p>
              <p className="footer__area-sub">Greater Phoenix Metropolitan Area</p>
            </div>

            <nav aria-label="Footer: explore">
              <h2 className="footer__title">Explore</h2>
              <ul>
                {exploreLinks.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} onClick={(e) => handleNavClick(e, l.href)}>{l.label}</a>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Footer: services">
              <h2 className="footer__title">Services</h2>
              <ul>
                {servicesLinks.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} onClick={(e) => handleNavClick(e, l.href)}>{l.label}</a>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Footer: appointments">
              <h2 className="footer__title">Appointments</h2>
              <ul>
                {appointmentLinks.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} onClick={(e) => handleNavClick(e, l.href)}>{l.label}</a>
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
          </div>
        </div>
      </footer>
    </div>
  );
}
