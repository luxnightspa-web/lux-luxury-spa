/** Single source of truth for name, address, phone and hours. Import it; never retype it. */
export const SITE = {
  name: "Lux Luxury Spa",
  url: "https://luxluxuryspa.com",
  phoneE164: "+918306833139",
  phoneDisplay: "+91 83068 33139",
  whatsapp: "918306833139",
  address: {
    full: "2nd Floor, Above Radhika Sweets, 818 Jan Path, Nirman Nagar, Jaipur, RJ 302019",
    street: "2nd Floor, Above Radhika Sweets, 818 Jan Path, Nirman Nagar",
    locality: "Jaipur",
    region: "RJ",
    postalCode: "302019",
    country: "IN",
  },
  hours: "Open 24 Hours (Monday–Sunday)",
  // From the verified Google Business Profile.
  placeId: "ChIJYREE9UW1bTkRiOjJ85ClrYg",
  mapsCid: "9848710002113112200",
  areas: ["Nirman Nagar", "Shyam Nagar", "Vaishali Nagar", "C-Scheme", "Malviya Nagar"],
} as const;

export const TEL_HREF = `tel:${SITE.phoneE164}`;
export const MAPS_URL = `https://maps.google.com/maps?cid=${SITE.mapsCid}`;
export const MAPS_EMBED = `${MAPS_URL}&output=embed`;
export const DIRECTIONS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=" +
  encodeURIComponent(`${SITE.name}, ${SITE.address.full}`) +
  `&destination_place_id=${SITE.placeId}`;

export function whatsappHref(message: string) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const absoluteUrl = (path: string) => `${SITE.url}${path}`;

export const TRACKING = {
  enabled: process.env.NEXT_PUBLIC_TRACKING !== "off",
  mode: process.env.NEXT_PUBLIC_TRACKING_MODE === "gtm" ? "gtm" : "gtag",
  gtmId: process.env.NEXT_PUBLIC_GTM_ID || "GTM-PZB88L36",
  ga4Id: process.env.NEXT_PUBLIC_GA4_ID || "G-WSMF411MMH",
  adsId: process.env.NEXT_PUBLIC_ADS_ID || "AW-17155709186",
  adsLabels: {
    call_click: process.env.NEXT_PUBLIC_ADS_LABEL_CALL || "C3IjCNm969QdEIKyvfQ_",
    whatsapp_click: process.env.NEXT_PUBLIC_ADS_LABEL_WHATSAPP || "",
    booking_submit: process.env.NEXT_PUBLIC_ADS_LABEL_BOOKING || "",
  },
} as const;
