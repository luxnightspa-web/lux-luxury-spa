// Checks the built site in ./out and the Google Ads files. Run after `npm run build`.
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const ORIGIN = "https://luxluxuryspa.com";
const NAP = "2nd Floor, Above Radhika Sweets, 818 Jan Path, Nirman Nagar, Jaipur, RJ 302019";
const errors = [];
const fail = (where, msg) => errors.push(`${where}: ${msg}`);
const text = (s) => s.replace(/&amp;/g, "&").replace(/&#x27;/g, "'").replace(/&quot;/g, '"');

if (!existsSync("out/index.html")) { console.error("Run `npm run build` first."); process.exit(1); }

const sitemap = [...readFileSync("out/sitemap.xml", "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const built = readdirSync("out", { recursive: true })
  .map(String).filter((f) => f.endsWith("index.html") && !/^(404|_not-found)\//.test(f))
  .map((f) => `${ORIGIN}/${f.replace(/index\.html$/, "")}`);
for (const u of built) if (!sitemap.includes(u)) fail(u, "built but not in sitemap.xml");
for (const u of sitemap) if (!built.includes(u)) fail(u, "in sitemap.xml but not built");
if (!readFileSync("out/robots.txt", "utf8").includes(`${ORIGIN}/sitemap.xml`)) fail("robots.txt", "no sitemap line");
if (!existsSync("out/.htaccess")) fail(".htaccess", "not copied to out");

const seen = { title: new Map(), description: new Map() };
for (const url of sitemap) {
  const path = url.slice(ORIGIN.length);
  const file = join("out", path, "index.html");
  if (!existsSync(file)) continue;
  const html = readFileSync(file, "utf8");
  const one = (re) => { const m = [...html.matchAll(re)]; return m.length === 1 ? text(m[0][1]) : null; };
  const title = one(/<title>([^<]*)<\/title>/g);
  const description = one(/<meta name="description" content="([^"]*)"/g);
  if (!title || title.length > 65) fail(path, `title missing, repeated or over 65 characters: ${title}`);
  if (!description || description.length < 70 || description.length > 165) fail(path, `description length ${description?.length}`);
  for (const [k, v] of Object.entries({ title, description })) {
    if (seen[k].has(v)) fail(path, `same ${k} as ${seen[k].get(v)}`); else seen[k].set(v, path);
  }
  if (one(/<link rel="canonical" href="([^"]*)"/g) !== url) fail(path, "canonical is not self-referencing");
  if (one(/<meta property="og:url" content="([^"]*)"/g) !== url) fail(path, "og:url is not self-referencing");
  for (const p of ["og:title", "og:description", "og:image", "og:type", "og:site_name"])
    if (!html.includes(`property="${p}"`)) fail(path, `${p} missing`);
  if ([...html.matchAll(/<h1[\s>]/g)].length !== 1) fail(path, "needs exactly one h1");
  if (/noindex/.test(html.match(/<meta name="robots"[^>]*>/)?.[0] ?? "")) fail(path, "noindex");
  if (!html.includes(NAP)) fail(path, "exact address missing");
  if (!html.includes("tel:+918306833139")) fail(path, "tel link missing");

  const types = [];
  for (const [, raw] of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) {
    const data = JSON.parse(raw);
    types.push(data["@type"]);
    if (/aggregateRating|"review"/.test(raw)) fail(path, "ratings or reviews in schema");
    if (data["@type"] === "DaySpa" && (data.address.streetAddress !== NAP.split(", Jaipur")[0] || !data.openingHoursSpecification)) fail(path, "DaySpa data wrong");
    if (data["@type"] === "Service" && (data.url !== url || data.provider?.name !== "Lux Luxury Spa")) fail(path, "Service data wrong");
  }
  if ((path === "/" || path === "/contact/") && !types.includes("DaySpa")) fail(path, "DaySpa schema missing");
  if ((/^\/services\/.+/.test(path) || path === "/gift-cards/") && !types.includes("Service")) fail(path, "Service schema missing");

  for (const [, href] of html.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
    const target = join("out", href);
    if (!existsSync(href.endsWith("/") ? join(target, "index.html") : target)) fail(path, `broken link ${href}`);
  }
}

// Google Ads: character limits, banned words, and negatives that would block our own keywords.
const csv = (f) => {
  const rows = readFileSync(`marketing/google-ads/${f}`, "utf8").trim().split("\n")
    .map((l) => [...l.matchAll(/(?:^|,)(?:"((?:[^"]|"")*)"|([^,]*))/g)].map((m) => (m[1] ?? m[2] ?? "").replace(/""/g, '"')));
  return rows.slice(1).map((r) => Object.fromEntries(rows[0].map((h, i) => [h, r[i] ?? ""])));
};
const banned = /\b(best|no\.? ?1|cures?|heals?|treats?|guaranteed?|erotic|sensual|sexy|russian|happy ending)\b|!|\d{5}/i;
for (const ad of csv("responsive-search-ads.csv")) {
  const heads = Object.entries(ad).filter(([k, v]) => /^Headline \d+$/.test(k) && v).map(([, v]) => v);
  const descs = Object.entries(ad).filter(([k, v]) => /^Description \d+$/.test(k) && v).map(([, v]) => v);
  if (heads.length !== 15 || descs.length !== 4) fail(ad["Ad Group"], `${heads.length} headlines, ${descs.length} descriptions`);
  if (new Set(heads.map((h) => h.toLowerCase())).size !== heads.length) fail(ad["Ad Group"], "repeated headline");
  for (const h of heads) if (h.length > 30) fail(ad["Ad Group"], `headline ${h.length} characters: ${h}`);
  for (const d of descs) if (d.length > 90) fail(ad["Ad Group"], `description ${d.length} characters: ${d}`);
  for (const p of ["Path 1", "Path 2"]) if (ad[p].length > 15) fail(ad["Ad Group"], `${p} too long`);
  for (const t of [...heads, ...descs]) if (banned.test(t)) fail(ad["Ad Group"], `policy risk: ${t}`);
  if (!sitemap.includes(ad["Final URL"])) fail(ad["Ad Group"], `final URL is not a page: ${ad["Final URL"]}`);
}
const keywords = csv("keywords.csv");
const negatives = csv("negative-keywords.csv");
for (const n of negatives) for (const k of keywords) {
  const [a, b] = [n.Keyword.toLowerCase(), k.Keyword.toLowerCase()];
  const hit = /exact/i.test(n["Criterion Type"]) ? a === b : ` ${b} `.includes(` ${a} `);
  if (hit && (!n["Ad Group"] || n["Ad Group"] === k["Ad Group"])) fail("negatives", `"${a}" blocks keyword "${b}"`);
}

if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log(`OK: ${sitemap.length} pages, ${keywords.length} keywords, ${negatives.length} negatives`);
