import { clinic, site } from "../data/site";

/**
 * Section 09 — Arizona Service Areas
 * Compact, cinematic regional feature grounded in genuine Arizona desert photography.
 */
export function Locations() {
  return (
    <section id="locations" className="locations-band" aria-labelledby="locations-title">
      <img
        className="locations-band__img"
        src="/images/locations/arizona-desert.webp"
        alt="Authentic Arizona desert garden with diverse cacti and distant mountain ridges; illustrative landscape photography"
        width={1800}
        height={960}
        loading="lazy"
        decoding="async"
      />
      <div className="locations-band__shade" aria-hidden="true" />
      <div className="container locations-band__inner">
        <div className="locations-panel" data-reveal>
          <span className="locations-panel__kicker">Rooted in Arizona</span>
          <h2 id="locations-title" className="display display--lg">
            Scottsdale. Phoenix.
            <br />
            <em className="display__italic">Beyond.</em>
          </h2>
          <p>
            A personalized approach to aesthetic care for individuals throughout Scottsdale,
            Phoenix, and the Greater Phoenix Metropolitan Area.
          </p>
          <ul className="locations-panel__areas" aria-label="Service areas">
            {site.locations.map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>
          {clinic.affiliationStatus === "confirmed" && clinic.address && (
            <p className="locations-panel__clinic">
              {clinic.name ? `${clinic.name} — ` : ""}
              {clinic.address}
              {clinic.mapsUrl && (
                <>
                  {" "}
                  ·{" "}
                  <a href={clinic.mapsUrl} target="_blank" rel="noopener noreferrer">
                    Directions ↗
                  </a>
                </>
              )}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
