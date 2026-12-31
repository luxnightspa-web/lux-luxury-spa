import { DIRECTIONS_URL, SITE, TEL_HREF } from "@/lib/site";

export function Nap({ directions = false }: { directions?: boolean }) {
  return (
    <address className="nap">
      <strong>{SITE.name}</strong>
      <span>{SITE.address.full}</span>
      <a href={TEL_HREF}>{SITE.phoneDisplay}</a>
      <span>{SITE.hours}</span>
      {directions && <a href={DIRECTIONS_URL} target="_blank" rel="noopener">Get directions on Google Maps</a>}
    </address>
  );
}
