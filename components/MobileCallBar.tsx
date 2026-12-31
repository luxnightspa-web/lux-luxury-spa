import { TEL_HREF, whatsappHref } from "@/lib/site";

export function MobileCallBar() {
  return (
    <div className="callbar" data-loc="mobile_bar">
      <a className="btn btn-lamp" href={TEL_HREF}>Call now</a>
      <a className="btn btn-teal" href={whatsappHref("Hello, I would like to book a visit at Lux Luxury Spa.")} target="_blank" rel="noopener">WhatsApp</a>
    </div>
  );
}
