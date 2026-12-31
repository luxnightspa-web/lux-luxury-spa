import Link from "next/link";
import { BookSection } from "@/components/BookSection";
import { CtaButtons } from "@/components/CtaButtons";
import { JsonLd } from "@/components/JsonLd";
import { MapEmbed } from "@/components/MapEmbed";
import { Nap } from "@/components/Nap";
import { PageIntro } from "@/components/PageIntro";
import { pageMetadata } from "@/lib/pages";
import { daySpaSchema } from "@/lib/schema";

export const metadata = pageMetadata("/contact/");

export default function Contact() {
  return (
    <>
      <JsonLd data={daySpaSchema} />
      <PageIntro trail={["/", "/contact/"]} title="Contact Lux Luxury Spa">
        <p className="lead">Call or message at any hour. Someone is here all night.</p>
        <CtaButtons />
      </PageIntro>
      <section className="pink" data-loc="visit">
        <div className="wrap split section">
          <div>
            <h2>Address and hours</h2>
            <Nap directions />
            <p>Look for Radhika Sweets, then come up to the second floor. Call if you cannot spot the entrance. <Link href="/how-to-reach/">See routes from across Jaipur</Link>.</p>
          </div>
          <MapEmbed />
        </div>
      </section>
      <BookSection />
    </>
  );
}
