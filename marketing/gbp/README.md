# Google Business Profile

Drafts only. Nothing is scheduled.

## Links

Built by `gbpUrl()` in `lib/gbp.ts`. `utm_content` shows which button was used; page canonicals ignore it.

| Field | Link |
| --- | --- |
| Website | `https://luxluxuryspa.com/?utm_source=google&utm_medium=organic&utm_campaign=gbp` |
| Appointment | `https://luxluxuryspa.com/contact/?utm_source=google&utm_medium=organic&utm_campaign=gbp&utm_content=appointment` |
| Services | `https://luxluxuryspa.com/services/?utm_source=google&utm_medium=organic&utm_campaign=gbp&utm_content=services` |
| Couples massage | `https://luxluxuryspa.com/services/couple-spa-suite/?utm_source=google&utm_medium=organic&utm_campaign=gbp&utm_content=couples` |

Add the links only after the pages are live, or they lead to 404s.

## Fix first

1. **Address.** The profile has extra lines ("clove Dental", "Nearby Chhabra restaurant", "brijilpura"). Make it: `2nd Floor, Above Radhika Sweets, 818 Jan Path, Nirman Nagar`, Jaipur, Rajasthan 302019. Google may ask you to verify again, so do not change the name or category on the same day.
2. **Website suggestion.** Google suggests `https://www.luxluxuryspa.com/`. Reject it. The site has no www.
3. **Service prices.** Couples massage is listed at ₹999, below a single Swedish massage at ₹1200. Confirm whether ₹999 is per person.
4. **Services to check.** Remove anything you do not really provide, for example the two "AI" rituals, sauna or 24K gold facial.

## Monday posts, 10:00 AM IST

Eight drafts are in `posts.json`, from 4 January to 22 February 2027.

Template for later weeks:

> [One reason to visit this week]. [What we offer that fits it, in one sentence]. [Open 24 hours, or the address].
> Button: BOOK or LEARN_MORE, with a link from `gbpUrl(path, "post-YYYY-MM-DD")`.

Rules: no phone number in the text (Google may reject it; use the button), no health claims, no invented discounts, real photos of your own rooms, and no guests in photos without written consent.

## Reviews

Reply only after the owner approves the wording. Never offer a discount for a review, and never confirm in public that someone visited or which treatment they had.
