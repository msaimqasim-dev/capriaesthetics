import { Eyebrow } from "../components/ui";
import { handleNavClick, ROUTES } from "../lib/router";

type BookingRow = {
  n: string;
  title: string;
  desc: string;
  format: string;
  cta: string;
  href: string;
};

const rows: BookingRow[] = [
  {
    n: "01",
    title: "In-Clinic Appointments",
    desc: "Advanced aesthetic treatments in a professional clinical setting in Scottsdale.",
    format: "In-person · Scottsdale, AZ",
    cta: "Book With Capri, RN In Clinic",
    href: `${ROUTES.booking}#pathway-clinic`,
  },
  {
    n: "02",
    title: "Private Events",
    desc: "Plan a private group aesthetic experience, bridal celebration, or gathering.",
    format: "By inquiry · Scottsdale & Phoenix",
    cta: "Inquire About an Event",
    href: `${ROUTES.booking}#pathway-events`,
  },
  {
    n: "03",
    title: "Virtual Consultations",
    desc: "Discuss skincare, hair restoration, and aesthetic goals remotely.",
    format: "Remote consultation · Arizona",
    cta: "Explore Virtual Consultations",
    href: `${ROUTES.booking}#pathway-virtual`,
  },
];

/**
 * Section 08 — Signature Luxury Booking Experience
 * 40/60 split inspired by a boutique hotel concierge: dark olive reflective
 * introductory panel paired with full-width horizontal booking rows.
 */
export function Booking() {
  return (
    <section
      id="booking"
      className="booking-section"
      aria-labelledby="booking-title"
    >
      <div className="booking-split">
        <div className="booking-intro">
          <img
            className="booking-intro__bg"
            src="/images/refined/home-booking-bg.jpg"
            alt=""
            aria-hidden="true"
            width={1600}
            height={1067}
            loading="lazy"
            decoding="async"
            style={{ objectPosition: "67% 50%" }}
          />
          <div className="booking-intro__shade" aria-hidden="true" />
          <div className="booking-intro__inner" data-reveal>
            <Eyebrow tone="champagne">Appointments</Eyebrow>
            <h2 id="booking-title" className="display display--lg">
              Begin your
              <br />
              <em className="display__italic">aesthetic journey.</em>
            </h2>
            <p className="booking-intro__text">
              Choose the experience that feels right for your goals and lifestyle. Individual
              injectable appointments take place in the clinic in Scottsdale.
            </p>
          </div>
        </div>

        <div className="booking-rows" role="list">
          {rows.map((row) => (
            <a
              key={row.n}
              role="listitem"
              href={row.href}
              className="booking-row"
              data-reveal
              onClick={(e) => handleNavClick(e, row.href)}
            >
              <span className="booking-row__num" aria-hidden="true">{row.n}</span>
              <div className="booking-row__main">
                <div className="booking-row__top">
                  <h3 className="display display--md booking-row__title">{row.title}</h3>
                  <span className="booking-row__format">{row.format}</span>
                </div>
                <p className="booking-row__desc">{row.desc}</p>
                <span className="booking-row__cta">
                  <span>{row.cta}</span>
                  <span className="booking-row__arrow" aria-hidden="true">→</span>
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
