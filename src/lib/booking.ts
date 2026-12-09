import { bookings, type InquiryOption } from "../data/site";

export const INQUIRY_EVENT = "capri:inquiry";

/**
 * Resolve a booking destination. Uses a configured external booking URL when
 * present; otherwise routes to the inquiry section with the matching interest
 * preselected. Completed bookings are never simulated.
 */
export function resolveBooking(key: keyof typeof bookings) {
  const cfg = bookings[key];
  if (cfg.url) {
    return {
      href: cfg.url,
      external: true,
      configured: true,
      inquiry: cfg.inquiry as InquiryOption,
    };
  }
  return {
    href: "#contact",
    external: false,
    configured: false,
    inquiry: cfg.inquiry as InquiryOption,
  };
}

/** Preselect an inquiry interest on the Let's Connect form. */
export function preselectInquiry(option: InquiryOption) {
  window.dispatchEvent(new CustomEvent<InquiryOption>(INQUIRY_EVENT, { detail: option }));
}
