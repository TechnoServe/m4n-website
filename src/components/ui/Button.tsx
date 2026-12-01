import Link from "next/link";
import type { ComponentProps } from "react";

const base =
  "inline-flex items-center justify-center rounded-control font-semibold whitespace-nowrap no-underline";

const variants = {
  // Orange action button; turns brown on hover
  primary: "bg-orange text-brown hover:bg-brown hover:text-white",
  // Orange button on the brown header; turns white on hover
  primaryOnDark: "bg-orange text-brown hover:bg-white hover:text-brown",
  // White outline, for use on the brown header or dark bands
  outlineLight: "border-2 border-white text-white hover:bg-white hover:text-brown",
  // Brown outline, for use on white
  outline: "border-2 border-brown text-brown hover:bg-brown hover:text-white",
} as const;

const sizes = {
  sm: "min-h-11 px-4 text-[15px]", // header
  compact: "min-h-12 px-[22px] text-[15px]", // secondary actions in bands
  md: "min-h-[52px] px-7 text-base", // in-section
  lg: "min-h-14 px-8 text-[17px]", // hero and closing band
} as const;

export type ButtonStyleProps = {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
};

export function buttonClass({ variant = "primary", size = "md" }: ButtonStyleProps = {}) {
  return `${base} ${variants[variant]} ${sizes[size]}`;
}

// Link that looks like a button.
export function ButtonLink({
  variant,
  size,
  className = "",
  ...props
}: ComponentProps<typeof Link> & ButtonStyleProps) {
  return <Link className={`${buttonClass({ variant, size })} ${className}`} {...props} />;
}

// Real <button>, e.g. form submit.
export function Button({
  variant,
  size,
  className = "",
  type = "button",
  ...props
}: ComponentProps<"button"> & ButtonStyleProps) {
  return (
    <button type={type} className={`${buttonClass({ variant, size })} ${className}`} {...props} />
  );
}

// Plain underlined link used beside a button, e.g. "See the results".
export function TextLink({ className = "", ...props }: ComponentProps<typeof Link>) {
  return <Link className={`text-base font-semibold ${className}`} {...props} />;
}
