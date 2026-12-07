import { TextLink, ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/Typography";
import { joinSteps } from "@/lib/content";
import { pages } from "@/lib/site";

// "How joining works": 3 steps. Used on Home and Membership.
export function JoinSteps({ ruleTop = false }: { ruleTop?: boolean }) {
  return (
    <Section ruleTop={ruleTop} reveal>
      <SectionHeading className="mb-8">How joining works</SectionHeading>

      <ol className="grid border-t border-line md:grid-cols-3">
        {joinSteps.map((step, i) => (
          <li
            key={step.n}
            // Subgrid lines up the titles across the three steps when a step label wraps.
            // The p's mb-7 stays inside the label row, so the spacing matches the design.
            className={`border-b border-line py-7 md:row-span-2 md:grid md:grid-rows-subgrid md:pr-7 ${
              i < joinSteps.length - 1 ? "md:border-r" : ""
            } ${i > 0 ? "md:pl-7" : ""}`}
          >
            <p className="mb-7 text-[15px] font-semibold text-brown-500">
              Step {step.n} · {step.time}
            </p>
            <div>
              <h3 className="mb-2 text-[22px] font-bold tracking-[-.3px] text-black">{step.title}</h3>
              <p className="leading-[1.55]">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-8 flex flex-wrap items-center gap-5">
        <ButtonLink href={pages.join.href}>Start the 5-minute application</ButtonLink>
        <TextLink href={pages.membership.href} className="text-[15px]">
          What membership includes
        </TextLink>
      </div>
    </Section>
  );
}
