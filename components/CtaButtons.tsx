import { SITE, TEL_HREF, whatsappHref } from "@/lib/site";

export function CtaButtons({ message = "Hello, I would like to book a visit at Lux Luxury Spa." }: { message?: string }) {
  return (
    <div className="cta">
      <a className="btn btn-lamp" href={TEL_HREF}>Call {SITE.phoneDisplay}</a>
      <a className="btn btn-line" href={whatsappHref(message)} target="_blank" rel="noopener">Book on WhatsApp</a>
    </div>
  );
}
