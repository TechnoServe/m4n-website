import type { Metadata } from "next";
import { ClosingBand } from "@/components/blocks/ClosingBand";
import { PagePlaceholder } from "@/components/PagePlaceholder";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <PagePlaceholder title="About" />
      <ClosingBand />
    </>
  );
}
