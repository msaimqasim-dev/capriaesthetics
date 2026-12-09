import { Eyebrow } from "../components/ui";
import { preselectInquiry, resolveBooking } from "../lib/booking";
import { clinic } from "../data/site";

type BookingRow = {
  n: string;
  title: string;
  desc: string;
  format: string;
  cta: string;
  key: "inClinic" | "concierge" | "virtual" | "events";
};

const rows: BookingRow[] = [
  {
    n: "01",
    title: "In-Clinic Appointments",
    desc: "Advanced aesthetic treatments in a professional clinical setting in Scottsdale.",
    format: "In-person · Scottsdale, AZ",
    cta: "Book With Capri, RN In Clinic",
    key: "inClinic",
  },
  {
    n: "02",
    title: "Concierge Appointments",
    desc: "Private group experiences and approved mobile services throughout Scottsdale and Phoenix.",
    format: "Approved mobile · Valley-wide",
    cta: "Book a Mobile Appointment",
    key: "concierge",
  },
  {
    n: "03",
    title: "Virtual Consultations",
    desc: "Discuss skincare, hair restoration, and aesthetic goals remotely.",
    format: "Remote consultation · Arizona",
    cta: "Schedule a Virtual Consultation",
    key: "virtual",
  },
  {
    n: "04",
    title: "Private Events",
    desc: "Plan a private group aesthetic experience, bridal celebration, or gathering.",
    format: "By inquiry · Scottsdale & Phoenix",
    cta: "Inquire About an Event",
    key: "events",
  },
];

/**
 * Section 08 — Signature Luxury Booking Experience
 * 40/60 split inspired by a boutique hotel concierge: dark olive reflective
 * introductory panel paired with four full-width horizontal booking rows.
 */
export function Booking() {
  const anyUnconfigured = rows.some((r) => !resolveBooking(r.key).configured);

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
            src="/images/editorial/appointments-room.jpg"
            alt=""
            aria-hidden="true"
            width={900}
            height={1200}
            loading="lazy"
            decoding="async"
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
              injectable visits are primarily directed to the clinical setting.
            </p>
            {(anyUnconfigured || clinic.affiliationStatus !== "confirmed") && (
              <p className="booking-intro__notice">
                {clinic.affiliationStatus !== "confirmed"
                  ? "Direct online booking links and verified clinic details will be activated once clinical affiliation is finalized. Selecting an option below opens the inquiry form."
                  : "Online booking links are not yet active; selecting an option directs you to the inquiry form."}
              </p>
            )}
          </div>
        </div>

        <div className="booking-rows" role="list">
          {rows.map((row) => {
            const target = resolveBooking(row.key);
            return (
              <a
                key={row.n}
                role="listitem"
                href={target.href}
                className="booking-row"
                data-reveal
                onClick={target.configured ? undefined : () => preselectInquiry(target.inquiry)}
                {...(target.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                <span className="booking-row__num" aria-hidden="true">
                  {row.n}
                </span>
                <div className="booking-row__main">
                  <div className="booking-row__top">
                    <h3 className="display display--md booking-row__title">{row.title}</h3>
                    <span className="booking-row__format">{row.format}</span>
                  </div>
                  <p className="booking-row__desc">{row.desc}</p>
                  <span className="booking-row__cta">
                    <span>{row.cta}</span>
                    <span className="booking-row__arrow" aria-hidden="true">
                      →
                    </span>
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
