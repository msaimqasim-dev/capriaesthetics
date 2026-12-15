import { useEffect, type ReactNode } from "react";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { HomePage } from "./pages/HomePage";
import { MeetCapriPage } from "./pages/MeetCapriPage";
import { ConciergePage, InClinicPage, ServicesPage } from "./pages/ServicePages";
import { EventsPage, HairPage, SkincarePage, VirtualPage } from "./pages/ConsultPages";
import { BiostimulatorsPage, FillersPage, LaserPage, NeurotoxinsPage, SkinHealthPage } from "./pages/TreatmentPages";
import { AestheticEditPage } from "./pages/AestheticEditPage";
import { ShopFavoritesPage } from "./pages/ShopFavoritesPage";
import { LetsConnectPage } from "./pages/LetsConnectPage";
import { BookingPage } from "./pages/BookingPage";
import { ROUTES, useRoute } from "./lib/router";

const PAGES: Record<string, { el: () => ReactNode; title: string }> = {
  [ROUTES.meetCapri]: { el: () => <MeetCapriPage />, title: "Meet Capri Wagenti, BSN, RN | Capri Aesthetics" },
  [ROUTES.services]: { el: () => <ServicesPage />, title: "Personalized Aesthetic Services Scottsdale & Phoenix | Capri" },
  [ROUTES.inClinic]: { el: () => <InClinicPage />, title: "In-Clinic Aesthetics Scottsdale | Capri Aesthetics" },
  [ROUTES.concierge]: { el: () => <ConciergePage />, title: "Concierge Aesthetics Scottsdale & Phoenix | Capri" },
  [ROUTES.skincare]: { el: () => <SkincarePage />, title: "Prescription Skincare Scottsdale & Phoenix | Capri" },
  [ROUTES.hair]: { el: () => <HairPage />, title: "Hair Restoration Consultations Arizona | Capri" },
  [ROUTES.virtual]: { el: () => <VirtualPage />, title: "Virtual Aesthetic Consultations | Capri Aesthetics" },
  [ROUTES.events]: { el: () => <EventsPage />, title: "Private Aesthetic Events Scottsdale & Phoenix | Capri" },
  [ROUTES.neurotoxins]: { el: () => <NeurotoxinsPage />, title: "Neurotoxins & Wrinkle Relaxation Scottsdale | Capri" },
  [ROUTES.fillers]: { el: () => <FillersPage />, title: "Dermal Fillers & Facial Balancing Scottsdale | Capri" },
  [ROUTES.biostimulators]: { el: () => <BiostimulatorsPage />, title: "Biostimulators & Regenerative Aesthetics | Capri" },
  [ROUTES.laser]: { el: () => <LaserPage />, title: "Laser & Energy-Based Treatments Scottsdale | Capri" },
  [ROUTES.skinHealth]: { el: () => <SkinHealthPage />, title: "Advanced Skin Health Scottsdale | Capri Aesthetics" },
  [ROUTES.edit]: { el: () => <AestheticEditPage />, title: "The Aesthetic Edit | Capri Aesthetics Journal" },
  [ROUTES.shop]: { el: () => <ShopFavoritesPage />, title: "Shop My Favorites | Capri Aesthetics" },
  [ROUTES.connect]: { el: () => <LetsConnectPage />, title: "Let's Connect | Capri Aesthetics" },
  [ROUTES.booking]: { el: () => <BookingPage />, title: "Book With Capri | Scottsdale & Phoenix Aesthetics" },
};

/** Editorial reveal: content remains visible by default; animates gently on scroll when permitted. */
function useReveal(route: string) {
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
  }, [route]);
}

export default function App() {
  const route = useRoute();
  useReveal(route);
  const page = PAGES[route];
  useEffect(() => {
    document.title = page?.title ?? "Aesthetic Nurse Injector Scottsdale & Phoenix | Capri";
  }, [page]);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header route={route} />
      <main id="main">
        {page ? page.el() : <HomePage />}
      </main>
      <Footer showClosing={!page} />
    </>
  );
}
