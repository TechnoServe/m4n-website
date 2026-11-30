"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { mainNav, pages } from "@/lib/site";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

const navLink =
  "rounded-control px-3 py-2.5 text-[15px] font-semibold whitespace-nowrap text-white no-underline hover:bg-brown-700 aria-[current=page]:bg-brown-700";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the mobile menu after navigating
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-50 bg-brown text-white">
      <div className="mx-auto flex min-h-[68px] max-w-site items-center justify-between gap-4 px-6 py-2">
        <Link href={pages.home.href} className="shrink-0">
          <Image
            src="/m4n-logo.svg"
            alt="Millers for Nutrition"
            width={118}
            height={42}
            priority
            className="h-10 w-auto"
          />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 min-[1100px]:flex">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(pathname, item.href) ? "page" : undefined}
              className={navLink}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2.5">
          <Link
            href={pages.signIn.href}
            className="hidden min-h-11 items-center rounded-control border-2 border-white px-4 text-[15px] font-semibold whitespace-nowrap text-white no-underline hover:bg-white hover:text-brown sm:inline-flex"
          >
            {pages.signIn.label}
          </Link>
          <Link
            href={pages.join.href}
            className="inline-flex min-h-11 items-center rounded-control bg-orange px-[18px] text-[15px] font-semibold whitespace-nowrap text-brown no-underline hover:bg-white"
          >
            {pages.join.label}
          </Link>
          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-control hover:bg-brown-700 min-[1100px]:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="border-t border-brown-700 px-6 pt-2 pb-6 min-[1100px]:hidden"
        >
          <ul className="flex flex-col gap-1">
            {[...mainNav, pages.signIn].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(pathname, item.href) ? "page" : undefined}
                  className={`block ${navLink}`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
