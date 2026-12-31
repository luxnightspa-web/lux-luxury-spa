import { ServicePage } from "@/components/ServicePage";
import { pageMetadata } from "@/lib/pages";

const path = "/services/couple-spa-suite/";
export const metadata = pageMetadata(path);

export default function Page() {
  return (
    <ServicePage
      path={path}
      title="Couple spa suite in Jaipur"
      lead="Side-by-side massage for two in one private suite, open day and night in Nirman Nagar."
      schema={{ name: "Couple Spa Suite", type: "Couples massage" }}
      treatment="Couple spa suite"
      related={["/services/full-body-massage-jaipur/", "/services/aromatherapy-deep-tissue/", "/gift-cards/"]}
      faq={[
        { q: "Do we both need to choose the same massage?", a: "No. One of you can have aromatherapy and the other deep tissue. Tell us both choices when you book." },
        { q: "Is the suite only for couples?", a: "No. Friends or family members who want to relax together can book it too." },
        { q: "Do we need to book ahead?", a: "We recommend it. The session needs a suite and two therapists free at the same time, so call before you travel." },
      ]}
    >
      <section className="wrap section split">
        <div>
          <h2>How it works</h2>
          <p>You share one room, each with your own massage table and your own therapist, and start together. Talk, or say nothing at all.</p>
          <p>People book it for anniversaries, birthdays, a break during a Jaipur trip, or simply because both of you are tired.</p>
        </div>
        <div>
          <h2>What to tell us when you book</h2>
          <ul className="ticks">
            <li>The date and time you would like.</li>
            <li>The massage each guest wants.</li>
            <li>Any injury, allergy, skin condition or pregnancy.</li>
            <li>If it is a surprise, whom we should call and whom we should not.</li>
          </ul>
        </div>
      </section>
    </ServicePage>
  );
}
