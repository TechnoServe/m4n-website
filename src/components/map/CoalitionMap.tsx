"use client";

import type { KeyboardEvent } from "react";
import type { MapGeometry } from "@/lib/map-geometry";
import type { Food } from "@/lib/results";

type CountsMode = {
  // Partner view: marker size and number = organisations per country; click selects
  counts: Record<string, number>;
  selected: string | null;
  onSelect: (country: string) => void;
};

type FoodMode = {
  // About view: countries that do not fortify the chosen food are dimmed
  food: Food | "all";
};

type Props = {
  geometry: MapGeometry;
  light?: boolean;
  label: string;
} & (CountsMode | FoodMode);

const JOINED = ["India", "Pakistan"];

// Label side in the partner-count view, so neighbours do not overlap
const LABEL_SIDE: Record<string, "start" | "end" | "below"> = {
  Indonesia: "end",
  Kenya: "start",
  Ethiopia: "start",
  Nigeria: "end",
  India: "below",
  Tanzania: "below",
};

export function CoalitionMap(props: Props) {
  const { geometry, light = false, label } = props;
  const isCounts = "counts" in props;
  const names = new Set(geometry.countries.map((c) => c.name));

  // Which coalition countries are highlighted
  const activeNames = new Set(
    isCounts
      ? props.selected
        ? [props.selected]
        : [...names]
      : geometry.countries
          .filter((c) => props.food === "all" || c.foods.includes(props.food))
          .map((c) => c.name),
  );

  const colors = light
    ? { land: "#E6E4E1", landStroke: "#FFFFFF", dimmed: "#C9BFB8", activeStroke: "#FFFFFF" }
    : { land: "#4A3934", landStroke: "#312320", dimmed: "#6B5B57", activeStroke: "#312320" };

  const maxCount = isCounts ? Math.max(1, ...Object.values(props.counts)) : 1;

  return (
    <svg viewBox={`0 0 ${geometry.width} ${geometry.height}`} role="group" aria-label={label} className="block h-auto w-full">
      {geometry.shapes.map((s) => {
        const inCoalition = names.has(s.name);
        const active = activeNames.has(s.name);
        const fill = !inCoalition ? colors.land : active ? "#F4624B" : colors.dimmed;
        const stroke = active ? colors.activeStroke : colors.landStroke;
        return (
          <path
            key={s.id}
            d={s.d}
            fill={fill}
            stroke={JOINED.includes(s.name) ? "none" : stroke}
            strokeWidth={active ? 0.8 : 0.5}
            className="transition-[fill] duration-400"
          />
        );
      })}
      <path
        d={geometry.joinOutline}
        fill="none"
        stroke={light ? "#FFFFFF" : "#312320"}
        strokeWidth={0.6}
        pointerEvents="none"
      />

      {geometry.countries.map((c) => {
        if (isCounts) {
          const n = props.counts[c.name] ?? 0;
          const r = 8 + Math.sqrt(n / maxCount) * 7;
          const selected = props.selected === c.name;
          const side = LABEL_SIDE[c.name] ?? "start";
          const select = () => props.onSelect(c.name);
          const onKey = (e: KeyboardEvent) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              select();
            }
          };
          return (
            <g
              key={c.name}
              transform={`translate(${c.centroid[0]},${c.centroid[1]})`}
              role="button"
              tabIndex={0}
              aria-pressed={selected}
              aria-label={`${c.name}: ${n} organisations`}
              onClick={select}
              onKeyDown={onKey}
              className="cursor-pointer outline-none [&:focus-visible>.core]:stroke-orange"
            >
              <circle r={r + 6} fill="#FFFFFF" opacity={selected ? 0.35 : 0.18} />
              <circle
                className="core"
                r={r}
                fill={light ? "#FFFFFF" : "#312320"}
                stroke={selected ? "#F4624B" : light ? "#312320" : "#FFFFFF"}
                strokeWidth={selected ? 3 : 2}
              />
              <text
                textAnchor="middle"
                dominantBaseline="middle"
                y={1}
                fill={light ? "#312320" : "#FFFFFF"}
                className="pointer-events-none text-[11px] font-bold"
              >
                {n}
              </text>
              <text
                x={side === "below" ? 0 : (side === "end" ? -1 : 1) * (r + 7)}
                y={side === "below" ? r + 12 : 1}
                textAnchor={side === "below" ? "middle" : side}
                dominantBaseline="middle"
                fill={light ? "#312320" : "#FFFFFF"}
                className="text-[14px] font-semibold"
              >
                {c.name}
              </text>
            </g>
          );
        }

        const shown = activeNames.has(c.name);
        const flip = c.name === "Indonesia";
        return (
          <g
            key={c.name}
            transform={`translate(${c.marker[0]},${c.marker[1]})`}
            opacity={shown ? 1 : 0.25}
            className="transition-opacity duration-400"
          >
            <circle r={18} fill="#FFFFFF" opacity={0.18} />
            <circle
              r={9}
              fill={light ? "#FFFFFF" : "#312320"}
              stroke={light ? "#312320" : "#FFFFFF"}
              strokeWidth={2}
            />
            <circle r={4} fill={light ? "#312320" : "#FFFFFF"} />
            <text
              x={flip ? -16 : 16}
              y={1}
              textAnchor={flip ? "end" : "start"}
              dominantBaseline="middle"
              fill={light ? "#312320" : "#FFFFFF"}
              className="text-[14px] font-semibold"
            >
              {c.name}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
