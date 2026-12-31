import { TRACKING } from "./site";

export type LeadEvent = "call_click" | "whatsapp_click" | "booking_submit";
type Params = Record<string, string | number | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Records one lead action. Never pass names, phone numbers or message text:
 * Google's terms forbid sending personal data to Analytics.
 */
export function trackLead(event: LeadEvent, params: Params = {}) {
  if (typeof window === "undefined" || !TRACKING.enabled) return;
  const detail = { ...params, page_path: window.location.pathname };

  if (TRACKING.mode === "gtm") {
    (window.dataLayer ??= []).push({ event, ...detail });
    return;
  }

  window.gtag?.("event", event, { ...detail, send_to: TRACKING.ga4Id, transport_type: "beacon" });
  const label = TRACKING.adsLabels[event];
  if (label) {
    window.gtag?.("event", "conversion", {
      send_to: `${TRACKING.adsId}/${label}`,
      value: 1,
      currency: "INR",
      transport_type: "beacon",
    });
  }
}

export const trackCallClick = (location: string) => trackLead("call_click", { link_location: location });
export const trackWhatsAppClick = (location: string) => trackLead("whatsapp_click", { link_location: location });
export const trackBookingSubmit = (service: string) =>
  trackLead("booking_submit", { service, method: "whatsapp" });
