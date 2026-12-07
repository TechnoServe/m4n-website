import type { Metadata } from "next";
import type { SitePage } from "./site";

// Search and link-preview settings. Server-only (reads environment variables at build time).

// Address used for links in previews, the sitemap and robots.txt.
// Set SITE_URL in Vercel once the final domain is live; until then Vercel's production address is used.
export const siteUrl =
  process.env.SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

// Search engines are kept out until launch, so the new site does not compete with the
// current WordPress site. At launch, set SITE_INDEXING=on for Production only in Vercel.
export const allowIndexing =
  process.env.SITE_INDEXING === "on" && process.env.VERCEL_ENV === "production";

export const siteName = "Millers for Nutrition";

// Share picture, drawn by src/app/opengraph-image.tsx.
export const shareImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Millers for Nutrition: Good for business. Great for people.",
};

// A page's openGraph replaces the layout's (it is not merged, and drops the share picture),
// so shared fields live here.
export const baseOpenGraph = {
  siteName,
  type: "website" as const,
  locale: "en",
  images: [shareImage],
};

// Title, description and link-preview text for one page.
export function pageMetadata(page: SitePage): Metadata {
  return {
    title: page.label,
    description: page.description,
    alternates: { canonical: page.href },
    openGraph: {
      ...baseOpenGraph,
      title: `${page.label} | ${siteName}`,
      description: page.description,
      url: page.href,
    },
  };
}
