import { useEffect, useRef, useState } from "react";
import { Logo } from "./ui";
import { handleNavClick, hasLightHero, ROUTES } from "../lib/router";

const SERVICE_LINKS = [
  { label: "In-Clinic Aesthetics", href: ROUTES.inClinic, desc: "Injectables, fillers & skin rejuvenation" },
  { label: "Concierge Aesthetics", href: ROUTES.concierge, desc: "Private events and virtual guidance" },
  { label: "Prescription Skincare", href: ROUTES.skincare, desc: "Personalized skin health pathways" },
  { label: "Hair Restoration", href: ROUTES.hair, desc: "Consultation & treatment pathways" },
  { label: "Virtual Consultations", href: ROUTES.virtual, desc: "Remote aesthetic guidance" },
  { label: "Private Events", href: ROUTES.events, desc: "Group & celebration experiences" },
];

export function Header({ route = "/" }: { route?: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const ddRef = useRef<HTMLLIElement>(null);
  const openedByHoverRef = useRef<boolean>(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const isHome = route === "/";
  const isMeet = route === "/meet-capri";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 44);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!dropdownOpen) return;
    const close = () => {
      openedByHoverRef.current = false;
      setDropdownOpen(false);
    };
    const onDown = (e: PointerEvent) => {
      if (ddRef.current && !ddRef.current.contains(e.target as Node)) close();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        ddRef.current?.querySelector<HTMLButtonElement>("button")?.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 1120px)");
    desktop.addEventListener("change", close);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [dropdownOpen]);

  useEffect(() => {
    const root = document.documentElement;
    if (!menuOpen) {
      root.classList.remove("menu-open");
      return;
    }
    root.classList.add("menu-open");
    const panel = menuRef.current;
    const focusables = () =>
      Array.from(panel?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? []);
    requestAnimationFrame(() => focusables()[0]?.focus());

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setMenuOpen(false);
        menuBtnRef.current?.focus();
        return;
      }
      if (e.key === "Tab") {
        const f = focusables();
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    const mq = window.matchMedia("(min-width: 1120px)");
    const onMq = () => {
      if (mq.matches) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
      root.classList.remove("menu-open");
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  const navLink = (label: string, href: string, active: boolean) => (
    <a
      className={`site-nav__link ${active ? "is-active" : ""}`}
      href={href}
      aria-current={active ? "page" : undefined}
      onClick={(e) => handleNavClick(e, href)}
    >
      {label}
    </a>
  );

  return (
    <header className={`site-header ${scrolled || menuOpen || hasLightHero(route) ? "is-scrolled" : "is-top"} ${!isHome ? "site-header--inner" : ""}`}>
      <div className="site-header__bar container">
        <Logo tone="light" className="site-header__logo" />

        <nav className="site-nav" aria-label="Primary">
          <ul className="site-nav__list">
            <li>{navLink("Home", ROUTES.home, isHome)}</li>
            <li>{navLink("Meet Capri", ROUTES.meetCapri, isMeet)}</li>
            <li
              className="site-nav__dd"
              ref={ddRef}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse" && !dropdownOpen) {
                  openedByHoverRef.current = true;
                  setDropdownOpen(true);
                }
              }}
              onPointerLeave={(e) => {
                if (e.pointerType !== "mouse" || document.getElementById("services-menu")?.contains(document.activeElement)) return;
                openedByHoverRef.current = false;
                setDropdownOpen(false);
              }}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) {
                  openedByHoverRef.current = false;
                  setDropdownOpen(false);
                }
              }}
            >
              <button
                type="button"
                className={`site-nav__link site-nav__toggle ${dropdownOpen || route.startsWith("/services") ? "is-active" : ""}`}
                aria-expanded={dropdownOpen}
                aria-controls="services-menu"
                onClick={() => {
                  if (openedByHoverRef.current) {
                    openedByHoverRef.current = false;
                    setDropdownOpen(true);
                    return;
                  }
                  setDropdownOpen((v) => !v);
                }}
              >
                Services <span aria-hidden="true" className="site-nav__caret" />
              </button>
              <div id="services-menu" className={`services-menu ${dropdownOpen ? "is-open" : ""}`} inert={!dropdownOpen}>
                <p className="services-menu__intro">
                  In-clinic aesthetics, private events, and virtual consultations in Scottsdale &amp; Phoenix.
                </p>
                <ul className="services-menu__list">
                  {SERVICE_LINKS.map((s) => (
                    <li key={s.href}>
                      <a href={s.href} onClick={(e) => { setDropdownOpen(false); handleNavClick(e, s.href); }}>
                        <span className="services-menu__label">{s.label}</span>
                        <span className="services-menu__desc">{s.desc}</span>
                      </a>
                    </li>
                  ))}
                </ul>
                <a
                  className="services-menu__foot"
                  href={ROUTES.services}
                  onClick={(e) => { setDropdownOpen(false); handleNavClick(e, ROUTES.services); }}
                >
                  <span>Not sure where to begin?</span>
                  <span>Explore All Services →</span>
                </a>
              </div>
            </li>
            <li>{navLink("The Aesthetic Edit", ROUTES.edit, route === ROUTES.edit)}</li>
            <li>{navLink("Shop My Favorites", ROUTES.shop, route === ROUTES.shop)}</li>
            <li>{navLink("Let's Connect", ROUTES.connect, route === ROUTES.connect)}</li>
          </ul>
        </nav>

        <a
          className="site-header__cta btn btn--dark btn--sm"
          href={ROUTES.booking}
          onClick={(e) => handleNavClick(e, ROUTES.booking)}
        >
          <span>Book With Capri</span>
          <span className="btn__arrow" aria-hidden="true">→</span>
        </a>

        <div className="site-header__mobile">
          <a
            className="site-header__cta btn btn--dark btn--sm"
            href={ROUTES.booking}
            onClick={(e) => handleNavClick(e, ROUTES.booking)}
          >
            <span>Book</span>
          </a>
          <button
            ref={menuBtnRef}
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span className="menu-toggle__label">{menuOpen ? "Close" : "Menu"}</span>
            <span className="menu-toggle__lines" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        ref={menuRef}
        className={`mobile-menu ${menuOpen ? "is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <div className="mobile-menu__inner container">
          <nav aria-label="Mobile">
            <ul className="mobile-menu__list">
              <li>
                <a href={ROUTES.home} onClick={(e) => { closeMenu(); handleNavClick(e, ROUTES.home); }}>
                  Home
                </a>
              </li>
              <li>
                <a href={ROUTES.meetCapri} onClick={(e) => { closeMenu(); handleNavClick(e, ROUTES.meetCapri); }}>
                  Meet Capri
                </a>
              </li>
              <li className="mobile-menu__group">
                <a className="mobile-menu__group-title" href={ROUTES.services} onClick={(e) => { closeMenu(); handleNavClick(e, ROUTES.services); }}>Services</a>
                <ul>
                  {SERVICE_LINKS.map((s) => (
                    <li key={s.href}>
                      <a href={s.href} onClick={(e) => { closeMenu(); handleNavClick(e, s.href); }}>
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
              <li>
                <a href={ROUTES.edit} onClick={(e) => { closeMenu(); handleNavClick(e, ROUTES.edit); }}>
                  The Aesthetic Edit
                </a>
              </li>
              <li>
                <a href={ROUTES.shop} onClick={(e) => { closeMenu(); handleNavClick(e, ROUTES.shop); }}>
                  Shop My Favorites
                </a>
              </li>
              <li>
                <a href={ROUTES.connect} onClick={(e) => { closeMenu(); handleNavClick(e, ROUTES.connect); }}>
                  Let's Connect
                </a>
              </li>
            </ul>
          </nav>
          <div className="mobile-menu__foot">
            <a className="btn btn--dark" href={ROUTES.booking} onClick={(e) => { closeMenu(); handleNavClick(e, ROUTES.booking); }}>
              <span>Book With Capri</span>
              <span className="btn__arrow" aria-hidden="true">→</span>
            </a>
            <p className="mobile-menu__note">Scottsdale &amp; Phoenix, Arizona</p>
          </div>
        </div>
      </div>
    </header>
  );
}
