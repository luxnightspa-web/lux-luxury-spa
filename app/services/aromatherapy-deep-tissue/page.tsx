import { ServicePage } from "@/components/ServicePage";
import { pageMetadata } from "@/lib/pages";

const path = "/services/aromatherapy-deep-tissue/";
export const metadata = pageMetadata(path);

export default function Page() {
  return (
    <ServicePage
      path={path}
      title="Aromatherapy and deep tissue massage in Jaipur"
      lead="One is soft and scented. The other is slow and firm. Here is how to tell which you want tonight."
      schema={{ name: "Aromatherapy and Deep Tissue Massage", type: ["Aromatherapy massage", "Deep tissue massage"] }}
      treatment="Aromatherapy massage"
      related={["/services/full-body-massage-jaipur/", "/services/couple-spa-suite/", "/gift-cards/"]}
      faq={[
        { q: "Does deep tissue massage hurt?", a: "It should feel firm, not painful. Tell your therapist straight away if it is too much and they will ease off." },
        { q: "Can I combine the two?", a: "Ask when you book. Many guests like firmer work on the back and lighter strokes elsewhere." },
        { q: "What if I am allergic to an oil?", a: "Tell us about any allergy or sensitive skin before the session so the oil can be changed or left out." },
      ]}
    >
      <section className="wrap section split">
        <div>
          <h2>Aromatherapy massage</h2>
          <p>Light, flowing strokes with aromatic oil in a quiet room. Choose it when your mind is busier than your muscles, or when you want to go home and sleep.</p>
          <p>Avoid strong perfume beforehand so the oil is the only scent in the room.</p>
        </div>
        <div>
          <h2>Deep tissue massage</h2>
          <p>Slow, firm pressure on areas that feel tight, often the back, neck and shoulders. Choose it after long hours at a desk, on a bike or at the gym.</p>
          <p>Some people feel a little tender the next day. If you have an injury, a blood-clotting condition or recent surgery, ask your doctor before booking.</p>
        </div>
      </section>
    </ServicePage>
  );
}
