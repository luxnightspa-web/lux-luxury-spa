# Google Ads starter pack

Drafts only. Every campaign, ad group, keyword and ad is set to **Paused**, and the budget is blank.

| File | Contents |
| --- | --- |
| `campaign.csv` | One Search campaign, Google Search only |
| `ad-groups.csv` | 7 ad groups, one theme each |
| `keywords.csv` | 34 keywords, each as exact and phrase |
| `responsive-search-ads.csv` | One ad per group: 15 headlines, 4 descriptions |
| `negative-keywords.csv` | Adult intent, jobs, products, unrelated services, other cities |

`npm run audit` checks character limits, risky words, landing pages, and that no negative blocks a keyword.

## Before you import

1. Put the new pages live first. The ads point to them.
2. In Google Ads Editor, import in the order of the table, then set budget and location.
3. Location: a radius around 818 Jan Path. Under location options choose **Presence**, not "Presence or interest".
4. Do not run this next to an active campaign with the same keywords. Pause one, or they compete for the same searches.
5. Bidding: start on Manual CPC. Move to Maximise conversions after about 30 real leads in 30 days.
6. Count one main conversion per action (see `docs/TRACKING.md`).

## Policy notes for India

- Google restricts adult content and rejects ads that hint at sexual services. Keep "wellness massage only" wording and the adult-intent negatives. Never bid on terms such as "russian spa" or "body to body".
- No medical claims. India's Drugs and Magic Remedies Act and the ASCI code restrict claims to cure or treat conditions. Say "for a tight back", not "cures back pain".
- No "best" or "No. 1" without independent proof, no phone number in ad text, no exclamation mark in headlines.
- Ads say "Trained Massage Therapists" because the current website does. Keep proof of training, or remove that headline.
- Negatives do not match close variants. Review search terms weekly and add new ones.

## Location asset checklist

- [ ] Business Profile address corrected (see `marketing/gbp/README.md`)
- [ ] Business Profile linked to this Ads account; only the Nirman Nagar location selected
- [ ] Location asset added at campaign level and showing the exact address
- [ ] Map pin sits on 818 Jan Path
- [ ] Hours show 24 hours, all seven days
- [ ] Call asset: +91 83068 33139, call reporting on, scheduled all day
- [ ] Sitelinks: Full Body Massage, Couple Spa Suite, Aroma & Deep Tissue, Directions
- [ ] Callouts: Open 24 Hours, Private Rooms, Walk-Ins Welcome
- [ ] Image assets: real photos of your own rooms, no people without consent
- [ ] Advertiser verification complete
