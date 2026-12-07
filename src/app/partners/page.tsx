import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { WhoWorksWhere } from "@/components/partners/WhoWorksWhere";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { DisplayHeading, Kicker, SectionHeading } from "@/components/ui/Typography";
import { getMapGeometry } from "@/lib/map-geometry";
import { ecosystemTotal, strategicPartnerRoles, strategicPartners } from "@/lib/partners";
import { pages } from "@/lib/site";

export const metadata: Metadata = pageMetadata(pages.partners);

export default function PartnersPage() {
  const geometry = getMapGeometry();

  return (
    <>
      <section className="border-b border-line">
        <Container className="pt-16 pb-12">
          <Kicker className="mb-4">Partners · {ecosystemTotal} organisations · 8 countries</Kicker>
          <DisplayHeading className="mb-6 max-w-[14em]">
            Partners in 8 countries make fortification work
          </DisplayHeading>
          <p className="max-w-[34em] text-[19px] leading-normal">
            Governments set standards. Industry associations bring mills together. Laboratories
            test. Suppliers deliver premix and equipment. M4N connects them around the mill.
          </p>
        </Container>
      </section>

      <Section spacing="md" reveal>
        <div className="mb-8 grid items-end gap-x-12 gap-y-6 md:grid-cols-2">
          <SectionHeading>Strategic Fortification Partners</SectionHeading>
          <p className="max-w-[34em] leading-[1.55]">
            Global companies and institutions that fund the coalition and supply what member mills
            need: premix, equipment, finance and nutrition science.
          </p>
        </div>
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] border-t border-l border-line">
          {strategicPartners.map((p) => (
            <li
              key={p.name}
              className="flex min-h-[170px] flex-col justify-between gap-7 border-r border-b border-line px-6 py-7"
            >
              <div className="text-2xl font-bold tracking-[-.6px] text-black">{p.name}</div>
              <div>
                <div className="text-[15px] leading-[1.45]">
                  {strategicPartnerRoles[p.name] ?? "Strategic partner"}
                </div>
                <div className="mt-1.5 text-[13px] text-brown-500">
                  Partner since {p.start === "Before 2024" ? "launch" : p.start}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section dark spacing="md">
        <div className="mb-10 grid items-end gap-x-12 gap-y-6 md:grid-cols-2">
          <SectionHeading className="text-white">Who works where</SectionHeading>
          <p className="max-w-[34em] leading-[1.55] text-sand">
            Tap a country to see who works there. The number is how many organisations work in that
            country; global partners are listed under Global.
          </p>
        </div>
        <WhoWorksWhere geometry={geometry} />
      </Section>

      <Section spacing="md" reveal containerClassName="grid items-end gap-8 md:grid-cols-[1.3fr_1fr]">
        <h2 className="text-[clamp(34px,5vw,68px)] leading-[.98] font-bold tracking-[-2.5px] text-pretty text-black">
          Work with the coalition in any of the 8 countries.
        </h2>
        <div className="flex flex-col items-start gap-4">
          <p className="max-w-[28em]">
            Suppliers, governments, funders and research institutions can partner with M4N. See what
            partners get and what they commit, then tell us what you bring.
          </p>
          <ButtonLink href={pages.partnerWithUs.href} variant="outline" size="lg">
            Partner with us
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
