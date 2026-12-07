import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { WhereItWorks } from "@/components/about/WhereItWorks";
import { ClosingBand } from "@/components/blocks/ClosingBand";
import { NumberedCells } from "@/components/blocks/NumberedCells";
import { SplitHero } from "@/components/blocks/SplitHero";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/Typography";
import { getMapGeometry } from "@/lib/map-geometry";
import { pages } from "@/lib/site";

export const metadata: Metadata = pageMetadata(pages.about);

const roles = [
  {
    title: "Member mills",
    text: "Fortify flour, oil or rice and send samples for testing. They own the quality and carry the result to market.",
  },
  {
    title: "Country teams",
    text: "TechnoServe staff in each country who confirm mills, visit them, arrange tests and track progress.",
  },
  {
    title: "Partners",
    text: "Governments set and enforce standards, laboratories test, associations convene, suppliers deliver premix and equipment.",
  },
  {
    title: "Funder",
    text: "The Gates Foundation funds the programme. Results are reported publicly on the Impact page.",
  },
];

export default function AboutPage() {
  const geometry = getMapGeometry();

  return (
    <>
      <SplitHero
        kicker="About · Implemented by TechnoServe · Funded by the Gates Foundation"
        title="A coalition of mills that put vitamins and minerals into everyday food"
        lead="Millers for Nutrition (M4N) works with mills in 8 countries that fortify flour, oil and rice. Mills join for free and get testing, technical help and recognition. In return, more of the food people buy every day meets the national fortification standard."
        image="/images/boy-chapati.png"
        imageAlt="A boy eating chapati made with fortified flour"
      />

      <Section spacing="md" reveal containerClassName="grid items-start gap-x-16 gap-y-8 md:grid-cols-2">
        <SectionHeading className="text-pretty">Why fortification, and why mills</SectionHeading>
        <div className="flex flex-col gap-[18px] text-[17px]">
          <p>
            Many people get enough calories but not enough iron, folic acid, vitamin A, zinc or B
            vitamins. The gap shows up as anaemia, birth defects and children who do not develop as
            they should.
          </p>
          <p>
            Adding those nutrients to staple foods during milling is one of the cheapest
            public-health measures known. It needs no change in what people eat and costs a fraction
            of a cent per serving.
          </p>
          <p>
            Most staple food passes through a mill. A few hundred mills, fortifying consistently to
            the national standard, can reach hundreds of millions of people. That is why M4N works
            with millers.
          </p>
        </div>
      </Section>

      <Section dark spacing="md" reveal>
        <SectionHeading className="mb-8 text-white">How the coalition works</SectionHeading>
        <NumberedCells items={roles} dark />
      </Section>

      <Section spacing="md" reveal>
        <div className="mb-8 grid items-end gap-x-12 gap-y-6 md:grid-cols-2">
          <SectionHeading>Where it works</SectionHeading>
          <p className="max-w-[34em] leading-[1.55]">
            Eight countries, each with its own standards and its own country team. The foods differ
            by what people eat most.
          </p>
        </div>
        <WhereItWorks geometry={geometry} />
      </Section>

      <Section
        spacing="md"
        ruleTop
        reveal
        containerClassName="grid items-end gap-x-16 gap-y-8 md:grid-cols-[1.3fr_1fr]"
      >
        <h2 className="text-[clamp(34px,5vw,68px)] leading-[.98] font-bold tracking-[-2.5px] text-pretty text-black">
          Next: mills that keep quality high on their own.
        </h2>
        <div className="flex flex-col items-start gap-4">
          <p className="max-w-[28em] leading-[1.55]">
            The next phase runs from December 2026 to 2029. The aim is that member mills fortify to
            standard without outside support, with national systems to test and recognise them.
          </p>
          <ButtonLink href={pages.contact.href} variant="outline">
            Contact the team
          </ButtonLink>
        </div>
      </Section>

      <ClosingBand />
    </>
  );
}
