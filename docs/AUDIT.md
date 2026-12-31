# Audit of luxluxuryspa.com, 31 December 2026

Source: public pages, plus read-only checks of Business Profile, Tag Manager and Search Console.

## Fix now

| Finding | Why it matters | Status |
| --- | --- | --- |
| Business Profile address differs from the website | Weakens local ranking and confuses guests | Owner action, see `marketing/gbp/README.md` |
| 5 of the 6 requested pages do not exist; `/contact/` redirects to `/how-to-reach/` | No page to rank or advertise for couple, gift card or treatment searches | Built here |
| Home page describes the business twice in schema, as "Lux Luxury Spa Jaipur" and "Lux Luxury Spa" | Google sees two names | One DaySpa entity here |
| Author schema contains broken links, such as `http://Code:%20Luxury%20HTML/C` | Invalid data | Gone here |
| "Happy Client" testimonial has no source | Reads as invented; risky under ASCI and consumer law | Not carried over |

## Fix soon

| Finding | Status |
| --- | --- |
| WordPress time zone is UTC-05:30. India is UTC+05:30, so scheduled posts run 11 hours late | Set Settings > General to Kolkata if WordPress stays |
| `/lux-luxury-spa/` has two titles and two descriptions, and competes with the home page | Redirects to `/` here |
| `/services/` description does not mention any service | Rewritten |
| Home page uses a stock photo as its main image | Replaced by a designed image; real photos would be better |
| Staff are called "certified" without evidence | Not carried over |
| WhatsApp taps are not counted as an Ads conversion | Helper ready, needs a label |
| `luxspa.pro` is not verified in Search Console | Owner action |

## Already good

`http://luxluxuryspa.com`, `https://www.luxluxuryspa.com` and `https://luxspa.pro` each reach the main domain in a single 301, canonicals are self-referencing, 24-hour opening hours are valid, the sitemap has no errors, and call taps record a conversion.

## Not tested

The plain `http://` versions of `www.luxluxuryspa.com` and `luxspa.pro` could not be reached from the build environment; their `https://` versions were checked. Page speed was not measured on real devices.
