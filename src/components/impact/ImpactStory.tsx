"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import {
  chapters,
  chartNotes,
  chartTitles,
  modesWithFoodFilter,
  type ChartMode,
} from "@/lib/impact";
import { foods, type Food } from "@/lib/results";
import { ImpactChart } from "./ImpactChart";

function ChartCard({
  mode,
  food,
  onFood,
}: {
  mode: ChartMode;
  food: Food | "all";
  onFood: (f: Food | "all") => void;
}) {
  const foodLabel = foods.find((f) => f.key === food)!.label.toLowerCase();
  const title = chartTitles[mode](foodLabel);

  return (
    <div className="border border-line bg-white">
      <div className="flex flex-col items-start gap-3 border-b border-line px-5 py-4">
        <div className="min-h-[1.4em] text-[15px] font-bold">{title}</div>
        {modesWithFoodFilter.includes(mode) && (
          <div role="group" aria-label="Filter by food" className="flex flex-wrap gap-1.5">
            {foods.map((f) => (
              <button
                key={f.key}
                type="button"
                aria-pressed={food === f.key}
                onClick={() => onFood(f.key)}
                className="min-h-[34px] rounded-control border-2 border-brown px-2.5 text-[13px] font-semibold whitespace-nowrap text-brown aria-pressed:bg-brown aria-pressed:text-white"
              >
                {f.label}
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="p-5">
        <ImpactChart mode={mode} food={food} title={title} />
      </div>
      <div className="border-t border-line px-5 pt-3 pb-4 text-[13px] leading-normal text-brown-500">
        {chartNotes[mode]}
      </div>
    </div>
  );
}

// Scrolling story: on desktop the chart sticks on the left and follows the
// chapter in the middle of the screen. On mobile each chapter shows its own chart.
export function ImpactStory() {
  const [mode, setMode] = useState<ChartMode>("reach");
  const [food, setFood] = useState<Food | "all">("all");
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const articles = listRef.current?.querySelectorAll<HTMLElement>("[data-chapter]");
    if (!articles?.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setMode(e.target.getAttribute("data-chapter") as ChartMode);
        }
      },
      // Only the band at the vertical middle of the screen counts
      { rootMargin: "-50% 0px -50% 0px" },
    );
    articles.forEach((a) => observer.observe(a));
    return () => observer.disconnect();
  }, []);

  return (
    <section>
      <Container className="grid items-start gap-12 md:grid-cols-[1.1fr_1fr]">
        <div className="sticky top-[84px] pt-8 pb-6 max-md:hidden">
          <ChartCard mode={mode} food={food} onFood={setFood} />
        </div>

        <div ref={listRef} className="flex flex-col">
          {chapters.map((ch) => (
            <article
              key={ch.key}
              data-chapter={ch.key}
              className="flex flex-col justify-center border-b border-line py-12 md:min-h-[72vh]"
            >
              <div className="mb-3 text-[15px] font-semibold text-brown-500">{ch.kicker}</div>
              <div className="mb-4 flex flex-wrap items-baseline gap-3">
                <span className="text-[clamp(64px,9vw,128px)] leading-[.9] font-bold tracking-[-5px] text-black">
                  {ch.n}
                </span>
                <span className="max-w-[9em] text-[clamp(18px,2vw,24px)] leading-[1.15] font-semibold">
                  {ch.unit}
                </span>
              </div>
              <h2 className="mb-3.5 text-[clamp(22px,2.4vw,30px)] leading-[1.2] font-bold tracking-[-.4px] text-pretty text-black">
                {ch.title}
              </h2>
              {ch.text && <p className="max-w-[34em] text-brown-500">{ch.text}</p>}
              <p className="mt-3.5 text-[13px] text-brown-500">{ch.meta}</p>

              <div className="mt-8 md:hidden">
                <ChartCard mode={ch.key} food={food} onFood={setFood} />
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
