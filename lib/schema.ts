import { MAPS_URL, SITE, absoluteUrl } from "./site";
import { PAGES, type PagePath } from "./pages";

/**
 * No aggregateRating or review here on purpose: Google does not allow a business to
 * mark up reviews about itself on its own site, and invented ratings risk a manual action.
 */
const SPA_ID = `${SITE.url}/#spa`;

const spaCore = {
  "@type": "DaySpa",
  "@id": SPA_ID,
  name: SITE.name,
  url: `${SITE.url}/`,
  telephone: SITE.phoneE164,
  image: absoluteUrl("/images/og.png"),
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.address.street,
    addressLocality: SITE.address.locality,
    addressRegion: SITE.address.region,
    postalCode: SITE.address.postalCode,
    addressCountry: SITE.address.country,
  },
} as const;

export const daySpaSchema = {
  "@context": "https://schema.org",
  ...spaCore,
  logo: absoluteUrl("/images/logo.png"),
  hasMap: MAPS_URL,
  // 00:00 to 23:59 is Google's documented way to say "open 24 hours".
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "00:00",
    closes: "23:59",
  },
  areaServed: SITE.areas.map((name) => ({ "@type": "Place", name: `${name}, Jaipur` })),
};

export function serviceSchema(path: PagePath, name: string, serviceType: string | string[]) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${absoluteUrl(path)}#service`,
    name,
    serviceType,
    description: PAGES[path].description,
    url: absoluteUrl(path),
    areaServed: { "@type": "City", name: "Jaipur" },
    provider: spaCore,
  };
}

export function breadcrumbSchema(trail: PagePath[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((path, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: PAGES[path].label,
      item: absoluteUrl(path),
    })),
  };
}
