import type { MetadataRoute } from "next";
import { allowIndexing, siteUrl } from "@/lib/seo";

// /robots.txt. Blocks all search engines until launch (see allowIndexing in src/lib/seo.ts).
export default function robots(): MetadataRoute.Robots {
  if (!allowIndexing) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
