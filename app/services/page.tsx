import Link from "next/link";
import { BookSection } from "@/components/BookSection";
import { CtaButtons } from "@/components/CtaButtons";
import { PageIntro } from "@/components/PageIntro";
import { pageMetadata } from "@/lib/pages";

export const metadata = pageMetadata("/services/");

export default function Services() {
  return (
    <>
      <PageIntro trail={["/", "/services/"]} title="Massage and spa services in Nirman Nagar, Jaipur">
        <p className="lead">Pick by the pressure you like. If you are unsure, tell us how you feel when you call and we will suggest one.</p>
        <CtaButtons />
      </PageIntro>
      <section className="wrap section">
        <h2>Compare the massages</h2>
        <div className="tablewrap" tabIndex={0} role="region" aria-label="Massage comparison">
          <table>
            <thead><tr><th scope="col">Massage</th><th scope="col">Pressure</th><th scope="col">Choose it when</th></tr></thead>
            <tbody>
              <tr><th scope="row"><Link href="/services/full-body-massage-jaipur/">Full body massage</Link></th><td>Light to medium</td><td>You want an all-over session to unwind</td></tr>
              <tr><th scope="row"><Link href="/services/aromatherapy-deep-tissue/">Aromatherapy massage</Link></th><td>Light</td><td>You like scented oil and a quiet, slow pace</td></tr>
              <tr><th scope="row"><Link href="/services/aromatherapy-deep-tissue/">Deep tissue massage</Link></th><td>Firm</td><td>Your back, neck or shoulders feel tight</td></tr>
              <tr><th scope="row">Herbal massage</th><td>Ask when you call</td><td>You prefer herbal preparations to scented oil</td></tr>
              <tr><th scope="row"><Link href="/services/couple-spa-suite/">Couple spa suite</Link></th><td>Each guest chooses</td><td>Two of you want to relax side by side</td></tr>
            </tbody>
          </table>
        </div>
      </section>
      <BookSection treatment="Help me choose" />
    </>
  );
}
