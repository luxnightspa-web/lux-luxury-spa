import { absoluteUrl } from "./site";
import type { PagePath } from "./pages";

const GBP_UTM = "utm_source=google&utm_medium=organic&utm_campaign=gbp";

/** Link for Google Business Profile. `content` tells the button or post apart in GA4. */
export function gbpUrl(path: PagePath, content?: string) {
  return `${absoluteUrl(path)}?${GBP_UTM}${content ? `&utm_content=${content}` : ""}`;
}

export const GBP_LINKS = {
  website: gbpUrl("/"),
  appointment: gbpUrl("/contact/", "appointment"),
  services: gbpUrl("/services/", "services"),
  couples: gbpUrl("/services/couple-spa-suite/", "couples"),
  giftCards: gbpUrl("/gift-cards/", "gift-cards"),
};
