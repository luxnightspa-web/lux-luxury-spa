# Going live

`npm run check` builds the static site into `out/`.

## Hostinger

**Uploading `out/` into `public_html` replaces the WordPress home page.** Do this first:

1. In hPanel, make a full backup (files **and** database) and download it.
2. Publish `out/` to a temporary Hostinger subdomain with `NEXT_PUBLIC_TRACKING=off` and look at it on a phone.
3. Move the WordPress files out of `public_html`; do not delete them. Leaving them in place mixes two sites.
4. Upload everything in `out/`, including the hidden `.htaccess`.
5. Clear the Hostinger and Cloudflare caches.
6. To undo: put the WordPress files back.

## Redirects

| From | To (one 301 hop) |
| --- | --- |
| `http://`, `www.` | Same page on `https://luxluxuryspa.com` |
| `luxspa.pro` and `www.luxspa.pro` | Same page if it exists, otherwise `/` |
| `/lux-luxury-spa/`, `/feed/`, `/author/...` | `/` |
| `/sitemap_index.xml` | `/sitemap.xml` |

- `https://luxspa.pro` and `https://www.luxluxuryspa.com` already answer with one 301 to the main domain (checked 31 December 2026). Keep both working after launch.
- `luxspa.pro` currently sends every page to `/`. That redirect is made outside this site, so the page-by-page rules above only apply if the domain is later attached to it.
- Today `/contact/` redirects to `/how-to-reach/`, and browsers remember that. So `/how-to-reach/` stays a real page: redirecting it back to `/contact/` would trap returning visitors in a loop.
- Nginx: `deploy/nginx.conf`. Vercel: `vercel.json` (add all four domains; Vercel's own http to https redirect is a 308, which Google treats like a 301).

## After launch

1. Search Console: submit `https://luxluxuryspa.com/sitemap.xml`, remove `sitemap_index.xml`, inspect `/`.
2. Verify `luxspa.pro` in Search Console, then use Change of Address.
3. Test `/` and one service page in Google's Rich Results Test.
4. Check tracking (`docs/TRACKING.md`).
