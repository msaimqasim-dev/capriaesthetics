import { useEffect, useRef, useState } from "react";
import { Button, TextLink } from "./ui";
import { startWaterHero, type HeroArtworkConfig, type WaterHandle } from "../lib/water-gl";
import { ROUTES } from "../lib/router";
import { provider, site } from "../data/site";

/**
 * Calibrated coordinates matching the authentic photographic composites
 * built from real Pexels photographs (8484838, 20002405, 27798193, 31726249).
 */
const DESKTOP_ART: HeroArtworkConfig = {
  src: "/images/hero/capri-hero-desktop.webp",
  objectPosition: [0.68, 0.5],
  waterline: 0.6648,
  sphereCenter: [0.7198, 0.4778],
  sphereRadiusH: 0.1671,
};

const MOBILE_ART: HeroArtworkConfig = {
  src: "/images/hero/capri-hero-mobile.webp",
  objectPosition: [0.5, 0.45],
  waterline: 0.6298,
  sphereCenter: [0.5, 0.4605],
  sphereRadiusH: 0.1522,
};

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.matchMedia("(max-width: 767px)").matches : false
  );

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionMq.matches) {
      canvas.classList.remove("is-live");
      return;
    }

    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const artwork = isMobile ? MOBILE_ART : DESKTOP_ART;

    let handle: WaterHandle | null = null;
    let cancelled = false;
    let timerId = 0;

    const start = () => {
      if (cancelled) return;
      handle = startWaterHero(section, canvas, {
        artwork,
        coarsePointer: coarse,
        onReady: () => canvas.classList.add("is-live"),
        onFail: () => {
          canvas.classList.remove("is-live");
          handle?.destroy();
          handle = null;
        },
      });
    };

    const ric = (
      window as Window & {
        requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
        cancelIdleCallback?: (id: number) => void;
      }
    ).requestIdleCallback;

    if (ric) {
      timerId = ric(start, { timeout: 220 });
    } else {
      timerId = window.setTimeout(start, 80);
    }

    const onMotionChange = () => {
      if (motionMq.matches) {
        handle?.destroy();
        handle = null;
      }
    };
    motionMq.addEventListener("change", onMotionChange);

    return () => {
      cancelled = true;
      motionMq.removeEventListener("change", onMotionChange);
      const cic = (window as Window & { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback;
      if (cic) cic(timerId);
      else window.clearTimeout(timerId);
      handle?.destroy();
      handle = null;
    };
  }, [isMobile]);

  return (
    <section id="top" className="hero" ref={sectionRef} aria-labelledby="hero-title">
      <div className="hero__media" aria-hidden="true">
        <picture>
          <source media="(max-width: 767px)" srcSet={MOBILE_ART.src} width={960} height={1140} />
          <img
            className="hero__img"
            src={DESKTOP_ART.src}
            alt=""
            width={1920}
            height={1080}
            fetchPriority="high"
            decoding="async"
          />
        </picture>
        <canvas ref={canvasRef} className="hero__gl" />
        <div className="hero__shade" />
      </div>

      <div className="hero__inner container">
        <div className="hero__copy">
          <p className="eyebrow eyebrow--ivory hero__eyebrow">
            Aesthetic Nurse Injector · Scottsdale &amp; Phoenix, AZ
          </p>
          <h1 id="hero-title" className="hero__title">
            <span className="hero__line">Beauty beyond</span>{" "}
            <em className="hero__line hero__line--italic">the surface.</em>
          </h1>
          <p className="hero__tagline">{site.tagline}</p>
          <p className="hero__desc">
            Discover personalized aesthetic treatments, skin health, and concierge experiences with{" "}
            {provider.name}, {provider.credentials}. Thoughtfully tailored care that honors your
            natural features and individual goals.
          </p>
          <div className="hero__ctas">
            <Button href={ROUTES.booking} variant="dark">
              Book With Capri
            </Button>
            <TextLink href={ROUTES.inClinic} tone="ivory" arrow="↗">
              Explore Treatments
            </TextLink>
          </div>
        </div>
      </div>

      <a className="hero__scroll" href="#meet-capri" aria-label="Scroll to Meet Capri">
        <span>Scroll</span>
        <span className="hero__scroll-arrow" aria-hidden="true">↓</span>
      </a>

      <div className="hero__strip">
        <dl className="hero__strip-inner container">
          <div>
            <dt>Location</dt>
            <dd>Scottsdale &amp; Phoenix, Arizona</dd>
          </div>
          <div>
            <dt>Your Provider</dt>
            <dd>
              {provider.name}, {provider.credentials}
            </dd>
          </div>
          <div>
            <dt>Instagram</dt>
            <dd>
              <a href={site.instagram.url} target="_blank" rel="noopener noreferrer">
                {site.instagram.handle}
              </a>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

export function SignatureStrip() {
  const items = [
    "Aesthetic Artistry",
    "Clinical Knowledge",
    "Facial Harmony",
    "Personalized Care",
    "Graceful Aging",
  ];
  return (
    <div className="signature" role="region" aria-label="Brand values">
      <ul className="signature__list container">
        {items.map((item, i) => (
          <li key={item}>
            <span>{item}</span>
            {i < items.length - 1 && (
              <span className="signature__dot" aria-hidden="true">
                ·
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
