import type { MetadataRoute } from "next";
import { PAGES } from "@/lib/pages";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

/** Built from lib/pages.ts. Change a page's `updated` date there when its content changes. */
export default function sitemap(): MetadataRoute.Sitemap {
  return Object.entries(PAGES).map(([path, page]) => ({ url: absoluteUrl(path), lastModified: page.updated }));
}
