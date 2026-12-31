import { PageIntro } from "@/components/PageIntro";
import { pageMetadata } from "@/lib/pages";
import { SITE, TEL_HREF } from "@/lib/site";

export const metadata = pageMetadata("/privacy-policy/");

export default function Privacy() {
  return (
    <>
      <PageIntro trail={["/", "/privacy-policy/"]} title="Privacy policy">
        <p className="lead">How {SITE.name} handles information on luxluxuryspa.com.</p>
      </PageIntro>
      <section className="wrap section narrow">
        <h2>Information we receive</h2>
        <p>When you call or message us, we receive your phone number and the details you share to arrange your visit.</p>
        <p>The booking form writes a WhatsApp message on your own device. This website does not store what you type. We receive it only if you press send in WhatsApp, which has its own privacy policy.</p>
        <h2>Cookies and measurement</h2>
        <p>This website uses Google Tag Manager, Google Analytics and Google Ads conversion tracking. They may use cookies to record visits, taps on our call and WhatsApp buttons, and use of the booking form. We do not send your name or message to them. You can block cookies in your browser settings, and read <a href="https://policies.google.com/technologies/partner-sites" rel="noopener" target="_blank">how Google uses this data</a>.</p>
        <p>The Google Map loads only after you press “Show the map”.</p>
        <h2>How we use information</h2>
        <p>To answer enquiries, arrange visits and measure how our website and ads perform.</p>
        <h2>Contact</h2>
        <p>To ask a question or have your details deleted, call <a href={TEL_HREF}>{SITE.phoneDisplay}</a> or visit {SITE.address.full}.</p>
      </section>
    </>
  );
}
