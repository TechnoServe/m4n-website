import type { ComponentProps } from "react";

// Page-width wrapper: 1280px max, 24px side gutter.
export function Container({ className = "", ...props }: ComponentProps<"div">) {
  return <div className={`mx-auto w-full max-w-site px-6 ${className}`} {...props} />;
}
