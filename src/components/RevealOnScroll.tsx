"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Fade-in on scroll (design: sections marked data-reveal fade in and rise 12px as they come into view).
// Sections stay visible without JavaScript: they are only hidden once <html data-js> is set here.
// Shown sections get data-shown (not a class, so React never overwrites it). Styles are in globals.css.
const MARGIN = 80; // px beyond the window edge, as in the design

function isNearView(el: Element) {
  const r = el.getBoundingClientRect();
  return r.top < window.innerHeight + MARGIN && r.bottom > -MARGIN;
}

export function RevealOnScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const pending = [...document.querySelectorAll("[data-reveal]:not([data-shown])")];

    // Sections already on screen show straight away, so nothing flickers when the page loads.
    for (const el of pending) if (isNearView(el)) el.setAttribute("data-shown", "");
    document.documentElement.setAttribute("data-js", "");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-shown", "");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: `${MARGIN}px 0px` },
    );
    for (const el of pending) if (!el.hasAttribute("data-shown")) observer.observe(el);
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
