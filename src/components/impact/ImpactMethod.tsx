import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/Typography";
import { definitions, methodSteps } from "@/lib/impact";

// Dark band: how reach is estimated, plus key definitions.
export function ImpactMethod() {
  return (
    <Section dark spacing="band">
      <div className="mb-10 grid items-end gap-x-16 gap-y-8 md:grid-cols-[1fr_2fr]">
        <SectionHeading className="text-white">How reach is estimated</SectionHeading>
        <p className="max-w-[40em] text-[17px] leading-[1.55] text-sand">
          Reach is a modeled estimate, not a headcount. It combines what member mills produce, what
          the laboratories find, and what people eat.
        </p>
      </div>

      <ol className="grid gap-8 border-t border-brown-400 md:grid-cols-3">
        {methodSteps.map((s) => (
          <li key={s.kicker} className="-mt-px border-t-2 border-orange pt-5">
            <div className="mb-5 text-[15px] font-semibold text-stone">{s.kicker}</div>
            <h3 className="mb-2 text-[21px] font-bold tracking-[-.3px]">{s.title}</h3>
            <p className="text-[15px] text-sand">{s.text}</p>
          </li>
        ))}
      </ol>

      <dl className="mt-10 grid gap-8 border-t border-brown-700 pt-6 md:grid-cols-3">
        {definitions.map((d) => (
          <div key={d.term}>
            <dt className="mb-1.5 text-sm font-bold">{d.term}</dt>
            <dd className="text-sm text-stone">{d.text}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
