import { CtaButtons } from "@/components/CtaButtons";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { PageIntro } from "@/components/PageIntro";
import { pageMetadata } from "@/lib/pages";
import { serviceSchema } from "@/lib/schema";
import { SITE } from "@/lib/site";

const path = "/gift-cards/";
export const metadata = pageMetadata(path);

export default function GiftCards() {
  return (
    <>
      <JsonLd data={serviceSchema(path, "Spa Gift Card", "Spa gift card")} />
      <PageIntro trail={["/", path]} title="Give a massage at Lux Luxury Spa">
        <p className="lead">A gift card lets them pick the day, the hour and the massage. We are open 24 hours, so it fits any routine.</p>
        <CtaButtons message="Hello, I would like to arrange a spa gift card." />
      </PageIntro>
      <section className="wrap section narrow">
        <h2>How to arrange one</h2>
        <ol className="steps">
          <li><strong>Tell us what to give.</strong> Name a massage, a couple session or an amount.</li>
          <li><strong>Confirm the details.</strong> We tell you the price, how to pay and how long the card is valid.</li>
          <li><strong>Pass it on.</strong> The person you are giving it to calls or messages us to choose their time.</li>
        </ol>
      </section>
      <Faq
        items={[
          { q: "Can I arrange a gift card from outside Jaipur?", a: "Message us on WhatsApp and we will tell you how to pay and receive the card." },
          { q: "Can two people use it together?", a: "Yes, if you choose a couple session. Tell us it is for two." },
          { q: "How do I check the terms?", a: `Ask for the validity and terms in writing before you pay. Call ${SITE.phoneDisplay} at any hour.` },
        ]}
      />
    </>
  );
}
