# Lux Luxury Spa website

Static Next.js site for https://luxluxuryspa.com/, with Business Profile and Google Ads drafts.
Pushing to this repo does not publish anything.

```bash
npm install
npm run dev     # http://localhost:3000
npm run check   # type check, build to ./out, then audit every page
```

| Change | File |
| --- | --- |
| Name, address, phone, hours, tracking IDs | `lib/site.ts` |
| Page titles, descriptions, sitemap dates | `lib/pages.ts` |
| Redirects | `public/.htaccess`, `deploy/nginx.conf`, `vercel.json` (keep all three the same) |

Read next: [audit](docs/AUDIT.md), [going live](docs/DEPLOY.md), [tracking](docs/TRACKING.md), [Business Profile](marketing/gbp/README.md), [Google Ads](marketing/google-ads/README.md).
