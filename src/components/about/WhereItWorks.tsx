"use client";

import { useState } from "react";
import { CoalitionMap } from "@/components/map/CoalitionMap";
import type { MapGeometry } from "@/lib/map-geometry";
import { foods, type Food } from "@/lib/results";

// Sugar is left out of this filter, as in the design
const mapFoods = foods.filter((f) => f.key !== "sugar");

// Light map of the 8 countries; the food filter dims countries that do not fortify it.
export function WhereItWorks({ geometry }: { geometry: MapGeometry }) {
  const [food, setFood] = useState<Food | "all">("all");

  return (
    <>
      <div role="group" aria-label="Filter by food" className="mb-4 flex flex-wrap gap-1.5">
        {mapFoods.map((f) => (
          <button
            key={f.key}
            type="button"
            aria-pressed={food === f.key}
            onClick={() => setFood(f.key)}
            className="min-h-9 rounded-control border-2 border-brown px-3 text-[13px] font-semibold whitespace-nowrap text-brown aria-pressed:bg-brown aria-pressed:text-white"
          >
            {f.label}
          </button>
        ))}
      </div>
      <div className="overflow-hidden border border-line bg-white">
        <CoalitionMap
          geometry={geometry}
          light
          food={food}
          label="Map of the 8 M4N countries, highlighted by the food selected"
        />
      </div>
    </>
  );
}
