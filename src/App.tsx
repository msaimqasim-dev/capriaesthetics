import { useEffect } from "react";
import { Header } from "./components/Header";
import { Hero, SignatureStrip } from "./components/Hero";
import { Footer } from "./components/Footer";
import { MeetCapri } from "./sections/MeetCapri";
import { Pathways } from "./sections/Pathways";
import { Treatments } from "./sections/Treatments";
import { Credibility } from "./sections/Credibility";
import { Concierge } from "./sections/Concierge";
import { Booking } from "./sections/Booking";
import { Locations } from "./sections/Locations";
import { Editorial } from "./sections/Editorial";
import { Faq } from "./sections/Faq";
import { Contact } from "./sections/Connect";
import { sections } from "./data/site";

/** Editorial reveal: content remains visible by default; animates gently on scroll when permitted. */
function useReveal() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) return;
    const root = document.documentElement;
    root.classList.add("reveal-ready");
    const targets = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.06 }
    );
    targets.forEach((t) => io.observe(t));
    return () => {
      io.disconnect();
      root.classList.remove("reveal-ready");
    };
  }, []);
}

export default function App() {
  useReveal();
  const showEditorial = sections.showJournalPreview || sections.showShopFavorites;

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        {sections.signatureStrip && <SignatureStrip />}
        {sections.meetCapri && <MeetCapri />}
        {sections.pathways && <Pathways />}
        {sections.treatments && <Treatments />}
        {sections.credibility && <Credibility />}
        {sections.concierge && <Concierge />}
        {sections.booking && <Booking />}
        {sections.locations && <Locations />}
        {showEditorial && <Editorial />}
        {sections.faq && <Faq />}
        {sections.contact && <Contact />}
      </main>
      <Footer />
    </>
  );
}
