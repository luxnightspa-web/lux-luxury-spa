import type { Metadata } from "next";
import { SITE, absoluteUrl } from "./site";

/** Every indexable page. Metadata, sitemap.xml and breadcrumbs all read from here. */
export const PAGES = {
  "/": {
    label: "Home",
    title: "24-Hour Spa & Massage in Nirman Nagar, Jaipur | Lux Luxury Spa",
    description:
      "Lux Luxury Spa is open 24 hours in Nirman Nagar, Jaipur. Full body, aromatherapy, deep tissue and couple massage in private rooms. Call +91 83068 33139.",
    updated: "2026-12-31",
  },
  "/services/": {
    label: "Services",
    title: "Massage & Spa Services in Jaipur, Open 24 Hours | Lux Luxury Spa",
    description:
      "Compare full body, aromatherapy, deep tissue, herbal and couple massage at Lux Luxury Spa in Nirman Nagar, Jaipur, and choose the pressure that suits you.",
    updated: "2026-12-31",
  },
  "/services/full-body-massage-jaipur/": {
    label: "Full body massage",
    title: "Full Body Massage in Jaipur, Open 24 Hours | Lux Luxury Spa",
    description:
      "Head-to-toe full body massage in a private room in Nirman Nagar, Jaipur. Open 24 hours, every day. Call +91 83068 33139 or book on WhatsApp.",
    updated: "2026-12-31",
  },
  "/services/couple-spa-suite/": {
    label: "Couple spa suite",
    title: "Couple Spa Suite in Jaipur, Open 24 Hours | Lux Luxury Spa",
    description:
      "Side-by-side massage for two in a private suite in Nirman Nagar, Jaipur. Each guest chooses their own massage. Open 24 hours. Book by call or WhatsApp.",
    updated: "2026-12-31",
  },
  "/services/aromatherapy-deep-tissue/": {
    label: "Aromatherapy and deep tissue",
    title: "Aromatherapy & Deep Tissue Massage Jaipur | Lux Luxury Spa",
    description:
      "Soft aromatherapy or firm deep tissue massage in Nirman Nagar, Jaipur. See how they differ and pick the right pressure. Open 24 hours, private rooms.",
    updated: "2026-12-31",
  },
  "/gift-cards/": {
    label: "Gift cards",
    title: "Spa Gift Cards in Jaipur | Lux Luxury Spa, Nirman Nagar",
    description:
      "Give a massage at Lux Luxury Spa in Nirman Nagar, Jaipur. Arrange a spa gift card by phone or WhatsApp at any hour. Call +91 83068 33139.",
    updated: "2026-12-31",
  },
  "/contact/": {
    label: "Contact",
    title: "Contact Lux Luxury Spa | 818 Jan Path, Nirman Nagar, Jaipur",
    description:
      "Find Lux Luxury Spa on the 2nd Floor, Above Radhika Sweets, 818 Jan Path, Nirman Nagar, Jaipur, RJ 302019. Open 24 hours. Call, WhatsApp or get directions.",
    updated: "2026-12-31",
  },
  "/how-to-reach/": {
    label: "How to reach us",
    title: "How to Reach Lux Luxury Spa in Nirman Nagar, Jaipur",
    description:
      "Routes to Lux Luxury Spa on Jan Path, Nirman Nagar from C-Scheme, Vaishali Nagar and Malviya Nagar, by metro, car or cab. Open 24 hours.",
    updated: "2026-12-31",
  },
  "/privacy-policy/": {
    label: "Privacy policy",
    title: "Privacy Policy | Lux Luxury Spa, Jaipur",
    description:
      "What Lux Luxury Spa receives when you call, message or book through luxluxuryspa.com, how it is used, and how to ask us to delete it.",
    updated: "2026-12-31",
  },
} as const;

export type PagePath = keyof typeof PAGES;

export function pageMetadata(path: PagePath): Metadata {
  const { title, description } = PAGES[path];
  const url = absoluteUrl(path);
  const image = {
    url: absoluteUrl("/images/og.png"),
    width: 1200,
    height: 630,
    alt: "Lux Luxury Spa, open 24 hours in Nirman Nagar, Jaipur",
  };
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", siteName: SITE.name, locale: "en_IN", url, title, description, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}
