"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { events, eventKindClass } from "@/lib/updates";
import { pages } from "@/lib/site";

const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const shortDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const pad = (n: number) => String(n).padStart(2, "0");
const dateKey = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parseKey = (key: string) => {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d);
};

// Today's date (YYYY-MM-DD) in the visitor's browser; null while rendering on the server,
// so the page can be built ahead of time without a stale "today".
const noopSubscribe = () => () => {};
export function useTodayKey() {
  return useSyncExternalStore(
    noopSubscribe,
    () => dateKey(new Date()),
    () => null,
  );
}

// "3 upcoming" in the page intro. Shows plain "Upcoming" until the browser knows today's date.
export function UpcomingEventCount() {
  const today = useTodayKey();
  if (!today) return <>Upcoming</>;
  return <>{events.filter((e) => e.date >= today).length} upcoming</>;
}

// Month calendar with the selected month's events listed beside it.
export function EventsCalendar() {
  const today = useTodayKey();
  const [offset, setOffset] = useState(0); // months from the current month

  const base = parseKey(today ?? events[0].date);
  const year = new Date(base.getFullYear(), base.getMonth() + offset, 1).getFullYear();
  const month = new Date(base.getFullYear(), base.getMonth() + offset, 1).getMonth();
  const monthPrefix = `${year}-${pad(month + 1)}`;

  // Weeks start on Monday.
  const startOffset = (new Date(year, month, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cellCount = Math.ceil((startOffset + daysInMonth) / 7) * 7;
  const cells = Array.from({ length: cellCount }, (_, i) => {
    const d = new Date(year, month, 1 - startOffset + i);
    const key = dateKey(d);
    return {
      key,
      day: d.getDate(),
      inMonth: d.getMonth() === month,
      isToday: key === today,
      events: events.filter((e) => e.date === key),
    };
  });
  const monthEvents = events.filter((e) => e.date.startsWith(monthPrefix));
  const label = `${monthNames[month]} ${year}`;

  const navButton =
    "min-h-11 min-w-11 rounded-control border-2 border-white text-lg font-bold text-white hover:bg-white hover:text-brown";

  return (
    <>
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="mb-2 text-[clamp(28px,3.4vw,44px)] leading-[1.05] font-bold tracking-[-1.2px]">
            Events
          </h2>
          <p className="text-sand">
            Webinars, trainings and meetings open to members and partners. Times are local to the
            venue.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Previous month"
            onClick={() => setOffset((o) => o - 1)}
            className={navButton}
          >
            ‹
          </button>
          <div className="min-w-[170px] text-center text-lg font-bold" aria-live="polite">
            {label}
          </div>
          <button
            type="button"
            aria-label="Next month"
            onClick={() => setOffset((o) => o + 1)}
            className={navButton}
          >
            ›
          </button>
        </div>
      </div>

      {/* Side by side from 1024px; below that the calendar takes the full width so event names stay readable. */}
      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        {/* The list beside the calendar carries the same events for screen readers. */}
        <div className="border border-brown-400" aria-hidden="true">
          <div className="grid grid-cols-7 border-b border-brown-400">
            {weekdays.map((d) => (
              <div key={d} className="px-2 py-2.5 text-[13px] font-semibold text-stone">
                {d}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7">
            {cells.map((c) => (
              <div
                key={c.key}
                className={`min-h-14 min-w-0 border-r border-b border-brown-700 p-1.5 sm:min-h-[88px] sm:p-2 ${
                  c.inMonth ? "text-white" : "text-brown-400"
                }`}
              >
                {c.isToday ? (
                  <div className="flex size-[26px] items-center justify-center rounded-full bg-orange text-[13px] font-bold text-brown">
                    {c.day}
                  </div>
                ) : (
                  <div className="py-[3px] text-[13px] font-semibold">{c.day}</div>
                )}
                {c.events.map((e) => (
                  <div
                    key={e.title}
                    title={e.title}
                    className={`mt-1 truncate text-[11px] font-semibold text-brown max-sm:h-1.5 max-sm:text-transparent sm:px-1.5 sm:py-[3px] ${eventKindClass[e.kind]}`}
                  >
                    {e.title}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="border-b border-brown-400 pb-2.5 text-sm font-semibold text-stone">
            In {monthNames[month]}
          </h3>
          {monthEvents.length === 0 && (
            <p className="mt-4 text-[15px] text-sand">
              No events this month. Use the arrows to look ahead.
            </p>
          )}
          <ul>
            {monthEvents.map((e) => {
              const d = parseKey(e.date);
              return (
                <li
                  key={e.date + e.title}
                  className="grid grid-cols-[64px_minmax(0,1fr)] gap-4 border-b border-brown-700 py-4"
                >
                  <div>
                    <div className="text-[26px] leading-none font-bold tracking-[-1px]">
                      {d.getDate()}
                    </div>
                    <div className="text-[13px] text-stone">{shortDays[d.getDay()]}</div>
                  </div>
                  <div>
                    <div className="mb-1 flex items-center gap-2">
                      <span
                        className={`size-3 shrink-0 rounded-full ${eventKindClass[e.kind]}`}
                        aria-hidden="true"
                      />
                      <span className="text-[13px] font-semibold text-stone">
                        {e.kind} · {e.time}
                      </span>
                    </div>
                    <div className="leading-[1.3] font-bold">{e.title}</div>
                    <div className="mt-0.5 text-sm text-sand">{e.place}</div>
                  </div>
                </li>
              );
            })}
          </ul>
          <Link
            href={pages.contact.href}
            className="mt-5 inline-block text-[15px] font-semibold text-white"
          >
            Ask your country team about an event
          </Link>
        </div>
      </div>
    </>
  );
}
