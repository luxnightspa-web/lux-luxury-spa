# Tracking

| Action | Event | GA4 | Google Ads conversion |
| --- | --- | --- | --- |
| Tap a `tel:` link | `call_click` | Sent | Sent, using the existing "Call button click" label |
| Tap a WhatsApp link | `whatsapp_click` | Sent | Off until you add a label |
| Submit the booking form | `booking_submit` | Sent | Off until you add a label |

Code: `lib/tracking.ts`. One listener (`components/LinkTracker.tsx`) covers every call and WhatsApp link.
`booking_submit` means the form opened WhatsApp. It does not prove the message was sent.
No names, numbers or message text are sent to Google.

## How it fires

- `NEXT_PUBLIC_TRACKING_MODE=gtag` (default): this code sends events. GTM still loads, and its GA4 tag records page views. This matches how the WordPress home page counts calls today.
- `NEXT_PUBLIC_TRACKING_MODE=gtm`: this code only pushes the three event names to `dataLayer`. First build a Custom Event trigger, a GA4 event tag and an Ads conversion tag for each one in GTM.

Do not mix the two, or each lead counts twice.

## To do in Google (nothing was changed)

1. Google Ads: create conversion actions "WhatsApp click" and "Booking submit" as **Secondary**. Put their labels in `.env.local`, then rebuild.
2. GA4: mark `call_click`, `whatsapp_click` and `booking_submit` as key events. Do not import them into Ads as well.
3. GTM: the container also loads GA4 `G-K6TTNQ5R3P` and Ads accounts `AW-18518744060`, `AW-18476904136` and `AW-18474763093`. Remove any you do not recognise.
4. After launch, open the site in Google Tag Assistant, tap each button once, and confirm one hit for each.
