import { Section } from "@/components/ui/Section";
import { Kicker, SectionHeading } from "@/components/ui/Typography";
import { profileFeatures } from "@/lib/membership";

const LEVELS = ["Free Access", "Starter", "Practitioner", "Champion"];
const CURRENT_LEVEL = 2; // index into LEVELS: Practitioner

// Feature list plus an illustration of a miller's dashboard.
// The dashboard card is a picture of the product, not live data.
export function ProfilePreview() {
  return (
    <Section spacing="md" reveal containerClassName="grid items-center gap-12 lg:grid-cols-2">
      <div>
        <Kicker>Your miller profile</Kicker>
        <SectionHeading className="mb-7 text-pretty">
          One dashboard shows your tests, your level and your next step
        </SectionHeading>
        <ol className="border-t border-line">
          {profileFeatures.map((f, i) => (
            <li
              key={f.title}
              className="grid grid-cols-[40px_minmax(0,1fr)] gap-4 border-b border-line-soft py-[18px]"
            >
              <div className="pt-0.5 text-[15px] font-semibold text-brown-500">
                {String(i + 1).padStart(2, "0")}
              </div>
              <div>
                <h3 className="mb-1 text-[17px] font-bold text-black">{f.title}</h3>
                <p className="text-[15px] leading-normal">{f.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div
        role="img"
        aria-label="Example miller dashboard: Kenya, maize flour, Level 3 Practitioner, 9 of 9 tests at national standard"
        className="bg-brown text-white shadow-[0_32px_80px_rgba(49,35,32,.28)]"
      >
        <div className="flex items-center justify-between gap-3 border-b border-brown-700 px-6 py-4">
          <div>
            <div className="text-xs font-semibold tracking-[.12em] text-stone uppercase">Your mill</div>
            <div className="text-[15px] font-bold">Kenya · Maize flour</div>
          </div>
          <span className="rounded px-3 py-1.5 text-[13px] font-bold whitespace-nowrap bg-orange text-brown">
            Level 3 · Practitioner
          </span>
        </div>

        <div className="border-b border-brown-700 px-6 pt-7 pb-6">
          <div className="text-[13px] font-semibold text-stone">Tests at national standard, 2026</div>
          <div className="mt-1.5 mb-4 flex items-baseline gap-3">
            <span className="text-[72px] leading-[.95] font-bold tracking-[-4px]">
              9<span className="text-orange">/9</span>
            </span>
            <span className="text-[15px] font-semibold text-lime">100% pass rate</span>
          </div>
          <div className="grid grid-cols-9 gap-1.5">
            {Array.from({ length: 9 }, (_, i) => (
              <span key={i} className="h-2.5 bg-lime" />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 border-b border-brown-700">
          {[
            ["Latest result", "112%", "of standard"],
            ["Next visit", "12 Mar", "technical team"],
            ["Courses", "2 of 3", "completed"],
          ].map(([label, value, note], i) => (
            <div key={label} className={`px-6 py-[18px] ${i < 2 ? "border-r border-brown-700" : ""}`}>
              <div className="text-[13px] text-stone">{label}</div>
              <div className="text-[clamp(22px,2.4vw,30px)] leading-[1.1] font-bold tracking-[-1.5px]">
                {value}
              </div>
              <div className="text-xs text-stone">{note}</div>
            </div>
          ))}
        </div>

        <div className="px-6 pt-5 pb-6">
          <div className="mb-2.5 flex justify-between text-[13px] font-semibold">
            <span>Path to Champion</span>
            <span className="text-stone">2 steps left</span>
          </div>
          <div className="grid grid-cols-4 gap-1">
            {LEVELS.map((l, i) => (
              <span key={l} className={`h-2 ${i <= CURRENT_LEVEL ? "bg-orange" : "bg-brown-700"}`} />
            ))}
          </div>
          <div className="mt-2 grid grid-cols-4 gap-1 text-[11px] font-semibold text-stone">
            {LEVELS.map((l, i) => (
              <span key={l} className={i === CURRENT_LEVEL ? "text-white" : ""}>
                {l}
              </span>
            ))}
          </div>
          <p className="mt-3.5 text-[13px] leading-normal text-stone">
            1 more workshop · 1 national fortification event
          </p>
        </div>
      </div>
    </Section>
  );
}
