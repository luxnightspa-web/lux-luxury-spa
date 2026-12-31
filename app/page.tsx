import Link from "next/link";
import { BookSection } from "@/components/BookSection";
import { CtaButtons } from "@/components/CtaButtons";
import { Faq } from "@/components/Faq";
import { HourWindows } from "@/components/HourWindows";
import { JsonLd } from "@/components/JsonLd";
import { MapEmbed } from "@/components/MapEmbed";
import { pageMetadata } from "@/lib/pages";
import { daySpaSchema } from "@/lib/schema";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata("/");

const TREATMENTS = [
  { href: "/services/full-body-massage-jaipur/", name: "Full body massage", text: "One unhurried session from head to toe. The place to start if you are not sure what to pick." },
  { href: "/services/couple-spa-suite/", name: "Couple spa suite", text: "Two guests, one private suite, side by side. You can each choose a different massage." },
  { href: "/services/aromatherapy-deep-tissue/", name: "Aromatherapy or deep tissue", text: "Soft strokes with scented oil, or slow, firm pressure for muscles that feel tight." },
];

export default function Home() {
  return (
    <>
      <JsonLd data={daySpaSchema} />
      <section className="hero" data-loc="hero">
        <div className="wrap">
          <h1>24-Hour Spa &amp; Massage in Nirman Nagar, Jaipur</h1>
          <div className="hero-side">
            <p className="lead">After a late shift, off an early train or on a slow Sunday, come up to the second floor above Radhika Sweets. Pick an hour to start a booking.</p>
            <CtaButtons />
          </div>
          <HourWindows />
        </div>
      </section>

      <section className="wrap section">
        <h2>Choose your massage</h2>
        <ul className="menu">
          {TREATMENTS.map((t) => (
            <li key={t.href}>
              <h3><Link href={t.href}>{t.name}</Link></h3>
              <p>{t.text}</p>
            </li>
          ))}
        </ul>
        <p>We also offer herbal massage. <Link href="/services/">Compare all massages</Link>, or <Link href="/gift-cards/">give one as a gift</Link>.</p>
      </section>

      <section className="pink" data-loc="visit">
        <div className="wrap split section">
          <div>
            <h2>Look for the sweet shop</h2>
            <p>We are at 818 Jan Path, on the second floor, directly above Radhika Sweets. Shyam Nagar is the nearest metro station, on the Pink Line.</p>
            <p>Coming from C-Scheme, Vaishali Nagar or Malviya Nagar? <Link href="/how-to-reach/">See the route from your area</Link>.</p>
          </div>
          <MapEmbed />
        </div>
      </section>

      <Faq
        items={[
          { q: "Are you really open all night?", a: "Yes. We are open 24 hours, Monday to Sunday. For a late-night visit, call before you set out so a room is ready." },
          { q: "Can I walk in without booking?", a: "Yes, at any hour. Booking first is safer if you are crossing the city." },
          { q: "Are the rooms private?", a: "Yes. Every session takes place in a private room." },
          { q: "How much does a massage cost?", a: `Prices depend on the massage and session you choose. Call ${SITE.phoneDisplay} or message us on WhatsApp for the current price before you book.` },
          { q: "What kind of spa is this?", a: "A professional massage spa. We offer wellness massage only and do not provide adult services." },
        ]}
      />
      <BookSection />
    </>
  );
}
