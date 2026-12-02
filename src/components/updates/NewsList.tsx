"use client";

import Image from "next/image";
import { useState } from "react";
import { FilterChips } from "@/components/ui/FilterChips";
import { SectionHeading } from "@/components/ui/Typography";
import { articleFilters, articles } from "@/lib/updates";

type Filter = (typeof articleFilters)[number];
const filterOptions = articleFilters.map((f) => ({ value: f, label: f }));

// News and stories: filter chips, a lead story, then the rest as a list.
export function NewsList() {
  const [filter, setFilter] = useState<Filter>("All");
  const shown = filter === "All" ? articles : articles.filter((a) => a.type === filter);
  const [lead, ...rest] = shown;

  return (
    <>
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <SectionHeading>News and stories</SectionHeading>
        <FilterChips label="Filter stories" options={filterOptions} value={filter} onChange={setFilter} />
      </div>

      <div aria-live="polite">
        {lead && (
          <article className="mb-8 grid border border-line md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
            <div className="relative min-h-[320px] bg-stone">
              <Image
                src={lead.image}
                alt=""
                fill
                sizes="(min-width: 768px) 55vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col justify-between gap-7 border-line p-[clamp(24px,3.5vw,44px)] max-md:border-t md:border-l">
              <div>
                <p className="mb-4 text-sm font-semibold text-brown-500">
                  {lead.type} · {lead.country} · {lead.date}
                </p>
                <h3 className="mb-3.5 text-[clamp(24px,2.8vw,38px)] leading-[1.1] font-bold tracking-[-1px] text-pretty text-black">
                  {lead.title}
                </h3>
                <p className="text-[17px] leading-normal">{lead.desc}</p>
              </div>
              {lead.href && (
                <a href={lead.href} className="font-semibold">
                  Read the story
                </a>
              )}
            </div>
          </article>
        )}

        <div className="border-t border-line">
          {rest.map((a) => (
            <article
              key={a.title}
              className="grid items-center gap-x-7 gap-y-4 border-b border-line-soft py-[18px] md:grid-cols-[120px_minmax(160px,.8fr)_minmax(0,2fr)_auto]"
            >
              <div className="relative h-20 w-[120px] bg-stone">
                <Image src={a.image} alt="" fill sizes="120px" className="object-cover" />
              </div>
              <div className="text-sm font-semibold text-brown-500">
                {a.type}
                <br />
                {a.country} · {a.date}
              </div>
              <div>
                <h3 className="mb-1 text-lg leading-[1.3] font-bold text-pretty text-black">{a.title}</h3>
                <p className="text-[15px] leading-normal text-brown-500">{a.desc}</p>
              </div>
              {a.href ? (
                <a href={a.href} className="text-[15px] font-semibold whitespace-nowrap">
                  Read<span className="sr-only">: {a.title}</span>
                </a>
              ) : (
                <span aria-hidden="true" />
              )}
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
