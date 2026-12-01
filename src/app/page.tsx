import { ClosingBand } from "@/components/blocks/ClosingBand";
import { JoinSteps } from "@/components/blocks/JoinSteps";
import { HomeHero } from "@/components/home/HomeHero";
import { MillerStory } from "@/components/home/MillerStory";
import { PartnerNetworkBand } from "@/components/home/PartnerNetworkBand";
import { ResultsPanel } from "@/components/home/ResultsPanel";
import { VideoFeature } from "@/components/home/VideoFeature";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <ResultsPanel />
      <VideoFeature />
      <MillerStory />
      <JoinSteps />
      <PartnerNetworkBand />
      <ClosingBand />
    </>
  );
}
