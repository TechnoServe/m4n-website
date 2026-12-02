"use client";

import { useState } from "react";
import { FilterChips } from "@/components/ui/FilterChips";
import { SectionHeading } from "@/components/ui/Typography";
import { resourceFilters, resources, type ResourceType } from "@/lib/updates";

const columns = "md:grid-cols-[minmax(0,2.4fr)_minmax(0,1fr)_minmax(0,1fr)_110px_80px]";
// On phones the details sit on one line, separated by dots.
const dot = "max-md:before:mr-2 max-md:before:content-['·']";

// Downloadable reports, standards and guides, filterable by type.
export function ResourceLibrary() {
  const [filter, setFilter] = useState<"All" | ResourceType>("All");
  const shown = filter === "All" ? resources : resources.filter((r) => r.type === filter);

  return (
    <>
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <SectionHeading className="mb-2">Resource library</SectionHeading>
          <p className="text-brown-500">
            Results reports, national standards and practical guides, ready to download. Members
            find mill-specific certificates in their profile.
          </p>
        </div>
        <FilterChips
          label="Filter resources"
          options={resourceFilters}
          value={filter}
          onChange={setFilter}
        />
      </div>

      <div className="border-t border-line" aria-live="polite">
        <div
          className={`grid gap-6 border-b border-line py-3 text-[13px] font-semibold text-brown-500 max-md:hidden ${columns}`}
          aria-hidden="true"
        >
          <span>Title</span>
          <span>Type</span>
          <span>Country</span>
          <span>Date</span>
          <span />
        </div>
        <ul>
          {shown.map((r) => (
            <li
              key={r.title}
              className={`flex flex-wrap items-center gap-x-2 gap-y-1 border-b border-line-soft py-4 text-[15px] md:grid md:gap-x-6 ${columns}`}
            >
              <div className="font-semibold text-black max-md:mb-1 max-md:w-full">{r.title}</div>
              <div className="text-brown-500">{r.type}</div>
              <div className={`text-brown-500 ${dot}`}>{r.country}</div>
              <div className={`text-brown-500 ${dot}`}>{r.date}</div>
              {r.href ? (
                <a href={r.href} download className={`font-semibold whitespace-nowrap ${dot}`}>
                  {r.format} ↓<span className="sr-only">: {r.title}</span>
                </a>
              ) : (
                <span className={`text-brown-500 ${dot}`}>{r.format}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
