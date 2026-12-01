import type { ComponentProps } from "react";

// Small label above a heading, e.g. "Stay connected".
export function Kicker({ className = "", ...props }: ComponentProps<"p">) {
  return <p className={`mb-3 text-[15px] font-semibold text-brown-500 ${className}`} {...props} />;
}

// Page title (one per page).
export function DisplayHeading({ className = "", ...props }: ComponentProps<"h1">) {
  return (
    <h1
      className={`text-[clamp(40px,6vw,84px)] leading-[.96] font-bold tracking-[-3px] text-pretty text-black ${className}`}
      {...props}
    />
  );
}

// Section heading.
export function SectionHeading({ className = "", ...props }: ComponentProps<"h2">) {
  return (
    <h2
      className={`text-[clamp(28px,3.4vw,44px)] leading-[1.05] font-bold tracking-[-1.2px] text-black ${className}`}
      {...props}
    />
  );
}

// Lead paragraph under a page title.
export function Lead({ className = "", ...props }: ComponentProps<"p">) {
  return <p className={`max-w-[28em] text-xl leading-[1.45] ${className}`} {...props} />;
}
