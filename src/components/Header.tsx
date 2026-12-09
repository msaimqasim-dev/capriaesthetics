import { useEffect, useRef, useState } from "react";
import { Logo } from "./ui";
import { conciergeServices, sections, services } from "../data/site";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const ddRef = useRef<HTMLLIElement>(null);
  const openedByHoverRef = useRef<boolean>(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const visibleInClinic = services.filter((s) => s.visible);
  const visibleConcierge = conciergeServices.filter((c) => c.visible);

  const serviceGroups = [
    ...(sections.treatments
      ? [
          {
            label: "In-Clinic Aesthetics",
            href: "#in-clinic",
            items: visibleInClinic.map((s) => ({
              label: s.title,
              href: `#service-${s.id}`,
            })),
          },
        ]
      : []),
    ...(sections.concierge
      ? [
          {
            label: "Concierge Aesthetics & Wellness",
            href: "#concierge",
            items: visibleConcierge.map((c) => ({
              label: c.title,
              href: c.id === "private-events" ? "#private-events" : "#concierge-index",
            })),
          },
        ]
      : []),
  ];

  const mainLinks = [
    { label: "Home", href: "#top" },
    ...(sections.meetCapri ? [{ label: "Meet Capri", href: "#meet-capri" }] : []),
  ];

  const trailingLinks = [
    ...(sections.showJournalPreview ? [{ label: "The Aesthetic Edit", href: "#journal" }] : []),
    ...(sections.showShopFavorites ? [{ label: "Shop My Favorites", href: "#favorites" }] : []),
    ...(sections.contact ? [{ label: "Let's Connect", href: "#contact" }] : []),
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 44);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!dropdownOpen) return;
    const onDown = (e: MouseEvent) => {
      if (ddRef.current && !ddRef.current.contains(e.target as Node)) setDropdownOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDropdownOpen(false);
        ddRef.current?.querySelector<HTMLButtonElement>("button")?.focus();
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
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

  return (
    <header className={`site-header ${scrolled || menuOpen ? "is-scrolled" : "is-top"}`}>
      <div className="site-header__bar container">
        <Logo tone="light" className="site-header__logo" />

        <nav className="site-nav" aria-label="Primary">
          <ul className="site-nav__list">
            {mainLinks.map((l) => (
              <li key={l.href}>
                <a className="site-nav__link" href={l.href}>
                  {l.label}
                </a>
              </li>
            ))}
            {serviceGroups.length > 0 && (
              <li
                className="site-nav__dd"
                ref={ddRef}
                onMouseEnter={() => {
                  if (!dropdownOpen) {
                    openedByHoverRef.current = true;
                    setDropdownOpen(true);
                  }
                }}
                onMouseLeave={() => {
                  openedByHoverRef.current = false;
                  setDropdownOpen(false);
                }}
              >
                <button
                  type="button"
                  className="site-nav__link site-nav__toggle"
                  aria-expanded={dropdownOpen}
                  aria-controls="services-menu"
                  aria-haspopup="true"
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
                <div
                  id="services-menu"
                  className={`services-menu ${dropdownOpen ? "is-open" : ""}`}
                >
                  {serviceGroups.map((g) => (
                    <div className="services-menu__group" key={g.label}>
                      <a
                        className="services-menu__title"
                        href={g.href}
                        onClick={() => setDropdownOpen(false)}
                      >
                        {g.label}
                      </a>
                      <ul>
                        {g.items.map((i) => (
                          <li key={i.label}>
                            <a href={i.href} onClick={() => setDropdownOpen(false)}>
                              {i.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </li>
            )}
            {trailingLinks.map((l) => (
              <li key={l.href}>
                <a className="site-nav__link" href={l.href}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a className="site-header__cta btn btn--dark btn--sm" href="#booking">
          <span>Book Now</span>
          <span className="btn__arrow" aria-hidden="true">→</span>
        </a>

        <div className="site-header__mobile">
          <a className="site-header__cta btn btn--dark btn--sm" href="#booking">
            <span>Book Now</span>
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
              {mainLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} onClick={closeMenu}>
                    {l.label}
                  </a>
                </li>
              ))}
              {serviceGroups.map((g) => (
                <li key={g.label} className="mobile-menu__group">
                  <a className="mobile-menu__group-title" href={g.href} onClick={closeMenu}>
                    {g.label}
                  </a>
                  <ul>
                    {g.items.map((i) => (
                      <li key={i.label}>
                        <a href={i.href} onClick={closeMenu}>
                          {i.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
              {trailingLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} onClick={closeMenu}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mobile-menu__foot">
            <a className="btn btn--dark" href="#booking" onClick={closeMenu}>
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
