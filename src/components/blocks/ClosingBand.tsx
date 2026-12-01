import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { pages } from "@/lib/site";

// "Ready to join?" band. Used at the end of Home, Membership and About.
export function ClosingBand() {
  return (
    <Section
      spacing="md"
      ruleTop
      aria-label="Join"
      containerClassName="grid items-end gap-8 md:grid-cols-[1.3fr_1fr]"
    >
      <h2 className="text-[clamp(34px,5vw,68px)] leading-[.98] font-bold tracking-[-2.5px] text-pretty text-black">
        Ready to join? The form takes about 5 minutes.
      </h2>
      <div className="flex flex-col items-start gap-4">
        <p className="max-w-[28em]">
          Your country team calls within 5 working days to confirm your mill and plan the first
          visit.
        </p>
        <ButtonLink href={pages.join.href} size="lg">
          {pages.join.label}
        </ButtonLink>
      </div>
    </Section>
  );
}
