import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/Typography";
import { levels } from "@/lib/membership";

function Bullets({ items, color }: { items: string[]; color: string }) {
  return (
    <ul className="flex flex-col gap-2 text-[15px] leading-normal">
      {items.map((t) => (
        <li key={t} className="relative pl-[18px]">
          <span className={`absolute top-2.5 left-0 h-0.5 w-2 ${color}`} aria-hidden="true" />
          {t}
        </li>
      ))}
    </ul>
  );
}

// Dark band: the four membership levels as a ladder.
export function MembershipLevels() {
  return (
    <Section id="levels" dark spacing="md" className="scroll-mt-20" reveal>
      <div className="mb-10 grid items-end gap-x-12 gap-y-6 md:grid-cols-2">
        <SectionHeading className="text-white">
          Four levels. Every mill starts at the first.
        </SectionHeading>
        <p className="max-w-[34em] leading-[1.55] text-sand">
          Each level adds support and asks a little more of your mill. Your country team tells you
          which level you qualify for and what moves you to the next.
        </p>
      </div>

      <ol className="border-t border-brown-400">
        {levels.map((level, i) => (
          <li
            key={level.name}
            className="grid gap-x-10 gap-y-5 border-b border-brown-400 py-8 md:grid-cols-[minmax(200px,.9fr)_1.3fr_1.3fr]"
          >
            <div>
              <div className="mb-2.5 text-[15px] font-semibold text-stone">Level {i + 1}</div>
              <h3 className="mb-2 text-[clamp(26px,2.8vw,36px)] leading-[1.05] font-bold tracking-[-1px] text-orange">
                {level.name}
              </h3>
              <p className="text-[15px] text-sand">{level.tag}</p>
            </div>
            <div>
              <div className="mb-3 text-sm font-semibold text-stone">Your mill qualifies when</div>
              <Bullets items={level.criteria} color="bg-orange" />
            </div>
            <div>
              <div className="mb-3 text-sm font-semibold text-stone">You get</div>
              <Bullets items={level.benefits} color="bg-lime" />
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-6 text-sm text-stone">
        Benefits accumulate: each level includes everything from the levels before it.
      </p>
    </Section>
  );
}
