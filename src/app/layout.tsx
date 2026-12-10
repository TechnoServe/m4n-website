import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { NewsletterBand } from "@/components/blocks/NewsletterBand";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { allowIndexing, baseOpenGraph, siteName, siteUrl } from "@/lib/seo";
import { pages } from "@/lib/site";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteName,
    template: `%s | ${siteName}`,
  },
  description: pages.home.description,
  alternates: { canonical: "/" },
  openGraph: { ...baseOpenGraph, title: siteName, description: pages.home.description, url: "/" },
  twitter: { card: "summary_large_image" },
  // Kept out of search engines until launch (see allowIndexing in src/lib/seo.ts).
  robots: allowIndexing ? undefined : { index: false, follow: false },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} flex min-h-screen flex-col font-sans antialiased`}>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:z-[60] focus:bg-cream focus:p-3"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <NewsletterBand />
        <SiteFooter />
        <RevealOnScroll />
      </body>
    </html>
  );
}
