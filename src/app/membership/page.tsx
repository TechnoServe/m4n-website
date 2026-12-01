import type { Metadata } from "next";
import { ClosingBand } from "@/components/blocks/ClosingBand";
import { JoinSteps } from "@/components/blocks/JoinSteps";
import { PagePlaceholder } from "@/components/PagePlaceholder";

export const metadata: Metadata = { title: "Membership" };

export default function MembershipPage() {
  return (
    <>
      <PagePlaceholder title="Membership" />
      <JoinSteps />
      <ClosingBand />
    </>
  );
}
