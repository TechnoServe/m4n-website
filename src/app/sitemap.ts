import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";
import { pages } from "@/lib/site";

// /sitemap.xml: every public page, from the page list in src/lib/site.ts.
// Sign in is left out: it is not useful in search results.
export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(pages)
    .filter((page) => page.href !== pages.signIn.href)
    .map((page) => ({ url: `${siteUrl}${page.href === "/" ? "" : page.href}` }));
}
