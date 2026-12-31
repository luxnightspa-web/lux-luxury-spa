import Script from "next/script";
import { TRACKING } from "@/lib/site";
import { LinkTracker } from "./LinkTracker";

export function TrackingScripts() {
  if (!TRACKING.enabled) return null;
  const { gtmId, adsId, mode } = TRACKING;
  return (
    <>
      <Script id="tracking-init" strategy="afterInteractive">{`
window.dataLayer=window.dataLayer||[];
window.gtag=window.gtag||function(){dataLayer.push(arguments);};
${mode === "gtag" ? `gtag('js',new Date());gtag('config','${adsId}');` : ""}
dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});
`}</Script>
      {mode === "gtag" && (
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${adsId}`} strategy="afterInteractive" />
      )}
      <Script src={`https://www.googletagmanager.com/gtm.js?id=${gtmId}`} strategy="afterInteractive" />
      <noscript>
        <iframe
          src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
          height="0"
          width="0"
          title="Google Tag Manager"
          style={{ display: "none", visibility: "hidden" }}
        />
      </noscript>
      <LinkTracker />
    </>
  );
}
