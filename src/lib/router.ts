import { useEffect, useState } from "react";

/**
 * Phase 1 routing architecture.
 * Completed routes: "/" and "/meet-capri".
 * Future routes are registered here and temporarily resolve to the
 * relevant homepage section so navigation never breaks.
 */

export const ROUTES = {
  home: "/",
  meetCapri: "/meet-capri",
  services: "/services",
  inClinic: "/services/in-clinic-aesthetics",
  concierge: "/services/concierge-aesthetics",
  skincare: "/services/prescription-skincare",
  hair: "/services/hair-restoration",
  virtual: "/services/virtual-consultations",
  events: "/services/private-events",
  neurotoxins: "/services/in-clinic-aesthetics/neurotoxins",
  fillers: "/services/in-clinic-aesthetics/dermal-fillers",
  biostimulators: "/services/in-clinic-aesthetics/biostimulators",
  laser: "/services/in-clinic-aesthetics/laser-treatments",
  skinHealth: "/services/in-clinic-aesthetics/advanced-skin-health",
  edit: "/the-aesthetic-edit",
  shop: "/shop-my-favorites",
  connect: "/lets-connect",
  booking: "/booking",
} as const;

export type RoutePath = (typeof ROUTES)[keyof typeof ROUTES];

/** All 18 routes completed in Phase 3 — fallback map kept empty for safety. */
const FALLBACK_ANCHOR: Record<string, string> = {};

const COMPLETED = new Set<string>([
  "/", "/meet-capri", "/services",
  "/services/in-clinic-aesthetics", "/services/concierge-aesthetics",
  "/services/prescription-skincare", "/services/hair-restoration",
  "/services/virtual-consultations", "/services/private-events",
  "/services/in-clinic-aesthetics/neurotoxins",
  "/services/in-clinic-aesthetics/dermal-fillers",
  "/services/in-clinic-aesthetics/biostimulators",
  "/services/in-clinic-aesthetics/laser-treatments",
  "/services/in-clinic-aesthetics/advanced-skin-health",
  "/the-aesthetic-edit",
  "/shop-my-favorites",
  "/lets-connect",
  "/booking",
]);

/** Pages whose hero is ivory — header keeps its dark bar for legibility. */
const LIGHT_HERO = new Set<string>([
  "/services", "/services/prescription-skincare", "/services/virtual-consultations",
  "/services/in-clinic-aesthetics/dermal-fillers",
  "/services/in-clinic-aesthetics/advanced-skin-health",
  "/the-aesthetic-edit",
  "/lets-connect",
  "/booking",
]);
export function hasLightHero(path: string): boolean { return LIGHT_HERO.has(path); }

export function isCompletedRoute(path: string): boolean {
  return COMPLETED.has(path);
}

export function getRouteFromLocation(): string {
  if (typeof window === "undefined") return "/";
  const hash = window.location.hash;
  if (hash.startsWith("#/")) {
    const p = hash.slice(1);
    return p.split("?")[0] || "/";
  }
  const p = window.location.pathname;
  if (p && p !== "/") return p;
  return "/";
}

export function getAnchorFromLocation(): string | null {
  if (typeof window === "undefined") return null;
  const hash = window.location.hash;
  if (hash.startsWith("#") && !hash.startsWith("#/")) return hash;
  return null;
}

let pendingAnchor: string | null = null;

export function consumePendingAnchor(): string | null {
  const a = pendingAnchor;
  pendingAnchor = null;
  return a;
}

export function navigate(to: string) {
  if (!to) return;
  // External
  if (/^https?:\/\//.test(to) || to.startsWith("mailto:") || to.startsWith("tel:")) {
    window.location.href = to;
    return;
  }
  // Pure anchor on same page
  if (to.startsWith("#") && !to.startsWith("#/")) {
    const current = getRouteFromLocation();
    const el = document.querySelector(to);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", (current === "/" ? "" : current) + to);
      return;
    }
    if (current === "/") return;
    // From inner page → go home then scroll
    pendingAnchor = to;
    history.pushState(null, "", "/");
    window.dispatchEvent(new PopStateEvent("popstate"));
    return;
  }
  // Route with optional anchor: "/meet-capri" or "/#booking" or "/meet-capri#journey"
  let path = to;
  let anchor: string | null = null;
  const hashIdx = to.indexOf("#");
  if (hashIdx >= 0) {
    path = to.slice(0, hashIdx) || "/";
    anchor = to.slice(hashIdx);
  }
  if (path === "") path = "/";
  const current = getRouteFromLocation();
  if (isCompletedRoute(path)) {
    if (anchor) pendingAnchor = anchor;
    if (path !== current) {
      history.pushState(null, "", anchor && path === "/" ? `/#${anchor.slice(1)}` : path + (anchor && path !== "/" ? anchor : ""));
      window.dispatchEvent(new PopStateEvent("popstate"));
    } else if (anchor) {
      const el = document.querySelector(anchor);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    return;
  }
  // Unfinished route → fallback to homepage section
  const fallback = FALLBACK_ANCHOR[path] || "#booking";
  pendingAnchor = fallback;
  if (current !== "/") {
    history.pushState(null, "", "/");
    window.dispatchEvent(new PopStateEvent("popstate"));
  } else {
    const el = document.querySelector(fallback);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", fallback);
  }
}

export function useRoute(): string {
  const [route, setRoute] = useState<string>(() => getRouteFromLocation());
  useEffect(() => {
    const onPop = () => {
      setRoute(getRouteFromLocation());
      const anchor = consumePendingAnchor() || getAnchorFromLocation();
      // Scroll handling after render
      requestAnimationFrame(() => requestAnimationFrame(() => {
        if (anchor) {
          const el = document.querySelector(anchor);
          if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
            return;
          }
        }
        window.scrollTo({ top: 0 });
      }));
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  return route;
}

/** Click handler for internal links. */
export function handleNavClick(e: React.MouseEvent<HTMLAnchorElement>, to: string) {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  if (e.button !== 0) return;
  e.preventDefault();
  navigate(to);
}
