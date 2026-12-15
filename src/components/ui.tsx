import { useId, useState, type ReactNode } from "react";
import { handleNavClick } from "../lib/router";

/** Capri Aesthetics logo. */
export function Logo({ tone = "light", className = "" }: { tone?: "light" | "dark"; className?: string }) {
  return (
    <a
      href="/"
      className={`logo logo--${tone} ${className}`}
      aria-label="Capri Aesthetics, back to home"
      onClick={(e) => handleNavClick(e, "/")}
    >
      <img className="logo__image" src="/capri-logo.svg" alt="" />
    </a>
  );
}

export function Eyebrow({ children, tone = "olive", as: Tag = "p" }: { children: ReactNode; tone?: "olive" | "champagne" | "taupe" | "ivory"; as?: "p" | "span" }) {
  return <Tag className={`eyebrow eyebrow--${tone}`}>{children}</Tag>;
}

type BtnProps = {
  href: string;
  children: ReactNode;
  variant?: "light" | "dark" | "ghost";
  external?: boolean;
  onClick?: () => void;
  className?: string;
  arrow?: "right" | "diag" | "none";
};

function isInternal(href: string) {
  return href.startsWith("/") || href.startsWith("#");
}

/** Rectangular button. light = olive on ivory, dark = champagne on dark, ghost = outline. */
export function Button({ href, children, variant = "light", external, onClick, className = "", arrow = "right" }: BtnProps) {
  const ext = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  const internal = !external && isInternal(href);
  return (
    <a
      href={href}
      className={`btn btn--${variant} ${className}`}
      onClick={(e) => {
        onClick?.();
        if (internal) handleNavClick(e, href);
      }}
      {...ext}
    >
      <span>{children}</span>
      {arrow === "right" && <span className="btn__arrow" aria-hidden="true">→</span>}
      {arrow === "diag" && <span className="btn__arrow" aria-hidden="true">↗</span>}
    </a>
  );
}

export function TextLink({ href, children, tone = "olive", arrow = "→", external, onClick }: { href: string; children: ReactNode; tone?: "olive" | "champagne" | "ivory"; arrow?: string; external?: boolean; onClick?: () => void }) {
  const ext = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  const internal = !external && isInternal(href);
  return (
    <a
      href={href}
      className={`textlink textlink--${tone}`}
      onClick={(e) => {
        onClick?.();
        if (internal) handleNavClick(e, href);
      }}
      {...ext}
    >
      <span>{children}</span>
      <span className="textlink__arrow" aria-hidden="true">{arrow}</span>
    </a>
  );
}

export interface AccordionItem {
  id: string;
  question: string;
  answer: ReactNode;
  kicker?: string;
}

/** Accessible accordion: buttons with aria-expanded, regions with aria-controls. */
export function Accordion({ items, defaultOpen = -1, variant = "faq" }: { items: AccordionItem[]; defaultOpen?: number; variant?: "faq" | "service" }) {
  const [open, setOpen] = useState<number>(defaultOpen);
  const uid = useId();
  return (
    <ul className={`accordion accordion--${variant}`}>
      {items.map((item, i) => {
        const expanded = open === i;
        const btnId = `${uid}-b-${i}`;
        const panelId = `${uid}-p-${i}`;
        return (
          <li key={item.id} className={`accordion__item ${expanded ? "is-open" : ""}`}>
            <h3 className="accordion__heading">
              <button
                id={btnId}
                type="button"
                className="accordion__button"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpen(expanded ? -1 : i)}
              >
                {item.kicker && <span className="accordion__kicker">{item.kicker}</span>}
                <span className="accordion__question">{item.question}</span>
                <span className="accordion__icon" aria-hidden="true" />
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={btnId} className="accordion__panel">
              <div className="accordion__inner">
                <div className="accordion__content">{item.answer}</div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
