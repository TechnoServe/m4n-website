"use client";

import { useState } from "react";
import { CoalitionMap } from "@/components/map/CoalitionMap";
import type { MapGeometry } from "@/lib/map-geometry";
import { ecosystemByCountry, partnerGroups } from "@/lib/partners";

const countries = Object.keys(ecosystemByCountry);
const counts = Object.fromEntries(countries.map((c) => [c, ecosystemByCountry[c].length]));

// Map of partner counts per country, with the selected country's partners listed below.
export function WhoWorksWhere({ geometry }: { geometry: MapGeometry }) {
  const [selected, setSelected] = useState("Kenya");
  const groups = partnerGroups(selected);
  const total = ecosystemByCountry[selected]?.length ?? 0;

  return (
    <>
      <div className="overflow-hidden border border-brown-400">
        <CoalitionMap
          geometry={geometry}
          label="Map of partner organisations by country. Select a country to list its partners."
          counts={counts}
          selected={selected}
          onSelect={setSelected}
        />
      </div>

      <div className="mt-6 border-t border-brown-400 pt-7" aria-live="polite">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
            <h3 className="text-[clamp(26px,3vw,36px)] font-bold tracking-[-.8px]">{selected}</h3>
            <span className="text-[15px] font-semibold text-stone">{total} organisations</span>
          </div>
          <div role="group" aria-label="Choose a country" className="flex flex-wrap gap-1.5">
            {countries.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={selected === c}
                onClick={() => setSelected(c)}
                className="min-h-9 rounded-control border-2 border-white px-3 text-[13px] font-semibold text-white aria-pressed:bg-white aria-pressed:text-brown"
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-x-10 gap-y-6">
          {groups.map((g) => (
            <div key={g.label}>
              <div className="mb-3 flex items-center gap-2 border-b border-brown-700 pb-2 text-sm font-semibold">
                <span className="size-3 rounded-full" style={{ background: g.color }} aria-hidden="true" />
                {g.label} · {g.names.length}
              </div>
              <ul className="flex flex-col gap-2 text-[15px] leading-[1.4]">
                {g.names.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
