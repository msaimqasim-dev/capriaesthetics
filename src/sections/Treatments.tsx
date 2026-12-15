import { useState } from "react";
import { Eyebrow, TextLink } from "../components/ui";
import { handleNavClick, ROUTES } from "../lib/router";
import { services, type Service } from "../data/site";

function TreatmentTile({
  service,
  index,
  featured = false,
}: {
  service: Service;
  index: number;
  featured?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const panelId = `svc-panel-${service.id}`;
  const num = String(index + 1).padStart(2, "0");
  const routeById: Record<string, string> = {
    neurotoxins: ROUTES.neurotoxins, fillers: ROUTES.fillers,
    biostimulators: ROUTES.biostimulators, laser: ROUTES.laser,
    "skin-health": ROUTES.skinHealth,
  };
  const route = routeById[service.id] ?? ROUTES.inClinic;

  return (
    <article
      id={`service-${service.id}`}
      className={`treatment ${featured ? "treatment--featured" : "treatment--tile"}`}
      data-reveal
    >
      <a href={route} className="treatment__media treatment__media--link" onClick={(e) => handleNavClick(e, route)} aria-label={`Explore ${service.title}`}>
        <img
          src={service.image}
          alt={service.alt}
          width={service.imageWidth}
          height={service.imageHeight}
          loading="lazy"
          decoding="async"
          style={{ objectPosition: service.imagePosition }}
        />
        <span className="treatment__num" aria-hidden="true">
          {num}
        </span>
      </a>

      <div className="treatment__body">
        <h3 className={`display ${featured ? "display--md" : "display--sm"} treatment__title`}>
          {service.title}
        </h3>
        <p className="treatment__desc">{service.description}</p>

        <div className="treatment__footer">
          <button
            type="button"
            className="textlink textlink--olive treatment__toggle"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((v) => !v)}
          >
            <span>{open ? "Hide Focus Areas" : "View Focus Areas"}</span>
            <span className="textlink__arrow" aria-hidden="true">
              {open ? "−" : "→"}
            </span>
          </button>

          <TextLink href={route} tone="olive">Explore Treatment</TextLink>
          <div
            id={panelId}
            className={`treatment__drawer ${open ? "is-open" : ""}`}
            aria-hidden={!open}
          >
            <div className="treatment__drawer-inner">
              <ul className="treatment__list">
                {service.potentialTreatments.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <TextLink href={route}>Explore this treatment</TextLink>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

/**
 * Section 05 — In-Clinic Treatment Collection
 * 12-column asymmetric editorial layout:
 * Left 5 columns = featured Neurotoxins panel
 * Right 7 columns = compact 2x2 supporting treatment grid
 */
export function Treatments() {
  const visible = services.filter((s) => s.visible);
  if (visible.length === 0) return null;

  const [featured, ...supporting] = visible;

  return (
    <section
      id="in-clinic"
      className="section section--ivory treatments"
      aria-labelledby="treatments-title"
    >
      <div className="container">
        <header className="section-head section-head--split" data-reveal>
          <div>
            <Eyebrow>In-Clinic Aesthetics</Eyebrow>
            <h2 id="treatments-title" className="display display--lg">
              The treatment collection.
            </h2>
          </div>
          <p className="section-head__text">
            Five core clinical categories tailored to facial rejuvenation, balance, and long-term
            skin quality in Scottsdale and Phoenix.
          </p>
        </header>

        <div className="treatments__asymmetric">
          <div className="treatments__lead">
            <TreatmentTile service={featured} index={0} featured />
          </div>
          <div className="treatments__subgrid">
            {supporting.map((service, idx) => (
              <TreatmentTile key={service.id} service={service} index={idx + 1} />
            ))}
          </div>
        </div>

        <p className="note">
          Recommendations follow individual assessment, and suitability is confirmed in consultation. Your plan is built around your features and skin — never a fixed menu.
        </p>
      </div>
    </section>
  );
}
