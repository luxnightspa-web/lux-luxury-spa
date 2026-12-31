import Link from "next/link";
import { ServicePage } from "@/components/ServicePage";
import { pageMetadata } from "@/lib/pages";

const path = "/services/full-body-massage-jaipur/";
export const metadata = pageMetadata(path);

export default function Page() {
  return (
    <ServicePage
      path={path}
      title="Full body massage in Jaipur"
      lead="A head-to-toe session in a private room in Nirman Nagar, at whatever hour suits you."
      schema={{ name: "Full Body Massage", type: "Full body massage" }}
      treatment="Full body massage"
      related={["/services/aromatherapy-deep-tissue/", "/services/couple-spa-suite/", "/gift-cards/"]}
      faq={[
        { q: "How firm is a full body massage?", a: "Light to medium by default. Say so at any point if you want more or less pressure." },
        { q: "Can I ask you to skip an area?", a: "Yes. Tell your therapist before the session starts and that area will be left out." },
        { q: "Can I come after midnight?", a: "Yes. We are open 24 hours, every day. Call first so a room is ready." },
      ]}
    >
      <section className="wrap section split">
        <div>
          <h2>What the session covers</h2>
          <p>Your therapist works through the back, shoulders, arms, legs and feet with steady, flowing strokes. You choose the pressure, and you stay covered except for the area being worked on.</p>
          <p>It suits a first visit, the end of a long week, or a day spent on trains and roads. If one tight spot is what brought you in, <Link href="/services/aromatherapy-deep-tissue/">deep tissue massage</Link> is the better choice.</p>
        </div>
        <div>
          <h2>Before you come</h2>
          <ul className="ticks">
            <li>Leave some time after a heavy meal.</li>
            <li>Tell us about injuries, recent surgery, skin conditions, allergies or pregnancy when you book.</li>
            <li>If you are being treated for a medical condition, ask your doctor first. Massage here is for relaxation and does not replace medical care.</li>
          </ul>
        </div>
      </section>
    </ServicePage>
  );
}
