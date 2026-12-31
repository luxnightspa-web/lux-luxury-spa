import { CtaButtons } from "@/components/CtaButtons";
import { MapEmbed } from "@/components/MapEmbed";
import { PageIntro } from "@/components/PageIntro";
import { pageMetadata } from "@/lib/pages";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata("/how-to-reach/");

/* Directions carried over from the WordPress page of the same address. */
export default function HowToReach() {
  return (
    <>
      <PageIntro trail={["/", "/how-to-reach/"]} title="How to reach us in Nirman Nagar">
        <p className="lead">We have one location: {SITE.address.full}. Call first so your room is ready when you arrive.</p>
        <CtaButtons />
      </PageIntro>
      <section className="wrap section split">
        <div>
          <h2>From C-Scheme</h2>
          <h3>By metro</h3>
          <ol className="steps">
            <li>Board the Pink Line at Sindhi Camp or Chandpole, towards Mansarovar.</li>
            <li>Get off at Shyam Nagar, on New Sanganer Road.</li>
            <li>Take an auto along Jan Path to Radhika Sweets.</li>
          </ol>
          <p>Trains stop at around 10:20 pm, so plan on a cab after a late session. Check Jaipur Metro for current times.</p>
          <h3>By car or cab</h3>
          <ol className="steps">
            <li>Head for Ajmer Road. The elevated road from the Gopalbari side carries you over Sodala.</li>
            <li>Come down on Ajmer Road and turn left onto Kings Road.</li>
            <li>Continue to the Jan Path crossing, then follow the map pin.</li>
          </ol>
        </div>
        <div>
          <h2>From Vaishali Nagar</h2>
          <ol className="steps">
            <li>Take Queens Road south to Ajmer Road and turn right.</li>
            <li>Turn left onto Kings Road. Stay on the road below the elevated road.</li>
            <li>Continue to the Jan Path crossing, then follow the map pin.</li>
          </ol>
          <h2>From Malviya Nagar</h2>
          <ol className="steps">
            <li>Get to Tonk Road and take the Gopalpura Bypass west.</li>
            <li>Pass Gurjar ki Thadi and carry on to Kings Road.</li>
            <li>Turn right and continue to the Jan Path crossing, then follow the map pin.</li>
          </ol>
          <p>This is the longest of the three trips, so confirm your slot before you set out.</p>
        </div>
      </section>
      <section className="pink"><div className="wrap section narrow"><h2>The last few metres</h2><p>Look for Radhika Sweets at 818 Jan Path. We are on the second floor, above the shop. Road closures and one-way rules change, so check live traffic before you start.</p><MapEmbed /></div></section>
    </>
  );
}
