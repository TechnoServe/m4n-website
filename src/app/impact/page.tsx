import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { pages } from "@/lib/site";
import { ImpactMethod } from "@/components/impact/ImpactMethod";
import { ImpactStory } from "@/components/impact/ImpactStory";
import { Container } from "@/components/ui/Container";
import { DisplayHeading, Kicker } from "@/components/ui/Typography";
import { results } from "@/lib/results";

export const metadata: Metadata = pageMetadata(pages.impact);

export default function ImpactPage() {
  // "Impact · Last updated … · Source: …", showing only the parts that are filled in
  const kicker = [
    "Impact",
    results.lastUpdated && `Last updated ${results.lastUpdated}`,
    results.source && `Source: ${results.source}`,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <>
      <section className="border-b border-line">
        <Container className="pt-16 pb-12">
          <Kicker className="mb-4">{kicker}</Kicker>
          <DisplayHeading className="mb-6 max-w-[13em]">
            780 million people eat better because member mills fortify
          </DisplayHeading>
          <p className="max-w-[32em] text-[19px] leading-normal">
            Nine hundred mills. Eight countries. Four staple foods. Every bag and bottle that meets
            the national standard adds the vitamins and minerals people need every day.
          </p>
        </Container>
      </section>
      <ImpactStory />
      <ImpactMethod />
    </>
  );
}
