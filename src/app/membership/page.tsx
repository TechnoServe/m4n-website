import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ClosingBand } from "@/components/blocks/ClosingBand";
import { JoinSteps } from "@/components/blocks/JoinSteps";
import { NumberedCells } from "@/components/blocks/NumberedCells";
import { SplitHero } from "@/components/blocks/SplitHero";
import { MemberVoices } from "@/components/membership/MemberVoices";
import { MembershipLevels } from "@/components/membership/MembershipLevels";
import { ProfilePreview } from "@/components/membership/ProfilePreview";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/Typography";
import { benefits } from "@/lib/membership";
import { pages } from "@/lib/site";

export const metadata: Metadata = pageMetadata(pages.membership);

export default function MembershipPage() {
  return (
    <>
      <SplitHero
        kicker="Membership · Free for mills in 8 countries"
        title="Testing, expert help and recognition for your mill. At no cost."
        lead="Join at the level that matches your mill today. Most mills qualify for Free Access straight away and move up as fortification quality improves."
        image="/images/mill-worker-checking-flour.png"
        imageAlt="Mill worker checking flour"
        actions={
          <>
            <ButtonLink href={pages.join.href} size="lg">
              Start the 5-minute application
            </ButtonLink>
            <a href="#levels" className="text-base font-semibold">
              See the four levels
            </a>
          </>
        }
      />

      <Section spacing="md" reveal>
        <SectionHeading className="mb-8">What members get</SectionHeading>
        <NumberedCells items={benefits} />
      </Section>

      <MembershipLevels />
      <ProfilePreview />
      <MemberVoices />
      <JoinSteps ruleTop />
      <ClosingBand />
    </>
  );
}
