"use client";

import { useState } from "react";
import { TextLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/Typography";
import { foodColors, foods, reachByCountry, results, type Food } from "@/lib/results";
import { pages } from "@/lib/site";

// "Results at a glance": 3 KPIs and people reached by country, filterable by food.
export function ResultsPanel() {
  const [food, setFood] = useState<Food | "all">("all");

  const rows = reachByCountry(food);
  const max = rows[0]?.value ?? 1;
  const total = rows.reduce((n, r) => n + r.value, 0);
  const foodLabel = foods.find((f) => f.key === food)!.label.toLowerCase();

  // The first KPI follows the food filter
  const kpis = results.kpis.map((k, i) =>
    i === 0 && food !== "all"
      ? { ...k, n: String(total), note: `Modeled estimate, ${foodLabel} only` }
      : k,
  );

  return (
    <section className="pt-[72px]" data-reveal="">
      <Container>
        <div className="mb-6 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <SectionHeading>Results at a glance</SectionHeading>
          <div role="group" aria-label="Filter by food" className="flex flex-wrap gap-1.5">
            {foods.map((f) => (
              <button
                key={f.key}
                type="button"
                aria-pressed={food === f.key}
                onClick={() => setFood(f.key)}
                className="min-h-10 rounded-control border-2 border-brown px-3.5 text-sm font-semibold whitespace-nowrap text-brown aria-pressed:bg-brown aria-pressed:text-white"
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid border border-line md:grid-cols-[1fr_1.4fr]">
          <dl className="border-line max-md:border-b md:border-r">
            {kpis.map((k) => (
              <div key={k.label} className="border-b border-line px-7 py-6 last:border-b-0">
                <dt className="text-sm font-semibold text-brown-500">{k.label}</dt>
                <dd className="mt-1 flex items-baseline gap-2.5">
                  <span className="text-[clamp(40px,4.5vw,60px)] leading-none font-bold tracking-[-2.5px] text-black">
                    {k.n}
                  </span>
                  <span className="font-semibold">{k.unit}</span>
                </dd>
                <dd className="mt-1.5 text-[13px] text-brown-500">{k.note}</dd>
              </div>
            ))}
          </dl>

          <div className="bg-white px-7 pt-6 pb-7">
            <div className="mb-[18px] flex flex-wrap items-baseline justify-between gap-3">
              <h3 className="text-[17px] font-bold">People reached, by country</h3>
              <span className="text-[13px] text-brown-500">Millions of people · {foodLabel}</span>
            </div>
            <ul className="flex flex-col gap-2.5">
              {rows.map((r) => (
                <li
                  key={r.name}
                  className="grid grid-cols-[96px_minmax(0,1fr)_56px] items-center gap-3 text-sm"
                >
                  <span className="font-semibold">{r.name}</span>
                  <div className="h-[18px] bg-sand" aria-hidden="true">
                    <div
                      className="h-full transition-[width] duration-300"
                      style={{
                        width: `${Math.round((r.value / max) * 100)}%`,
                        background: foodColors[food],
                      }}
                    />
                  </div>
                  <span className="text-right font-semibold">{r.value}M</span>
                </li>
              ))}
            </ul>
            <p className="mt-[18px] text-[13px] leading-normal text-brown-500">
              Modeled estimate of people eating adequately fortified food.
              {results.lastUpdated && ` Updated ${results.lastUpdated}.`}
            </p>
          </div>
        </div>

        <div className="flex justify-end pt-3.5">
          <TextLink href={pages.impact.href}>Explore the full results</TextLink>
        </div>
      </Container>
    </section>
  );
}
