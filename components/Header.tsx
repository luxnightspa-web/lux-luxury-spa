import Link from "next/link";
import { SITE, TEL_HREF } from "@/lib/site";

export function Header() {
  return (
    <header className="header" data-loc="header">
      <div className="wrap header-row">
        <Link href="/" className="logo">
          <img src="/images/logo.png" alt="Lux Luxury Spa, home" width={512} height={175} />
        </Link>
        <nav aria-label="Main">
          <Link href="/services/">Services</Link>
          <Link href="/gift-cards/">Gift cards</Link>
          <Link href="/contact/">Contact</Link>
        </nav>
        <a className="btn btn-lamp header-call" href={TEL_HREF}>Call {SITE.phoneDisplay}</a>
      </div>
    </header>
  );
}
