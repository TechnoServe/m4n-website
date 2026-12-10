import type { ComponentProps } from "react";
import { Container } from "./Container";

const spacing = {
  sm: "py-16", // 64px: newsletter
  band: "py-20", // 80px: dark bands
  md: "py-[88px]", // closing band, updates sections
  lg: "py-24", // 96px: most content sections
} as const;

type Props = ComponentProps<"section"> & {
  spacing?: keyof typeof spacing;
  ruleTop?: boolean; // thin rule above the section
  dark?: boolean; // brown background, white text
  containerClassName?: string;
  reveal?: boolean; // fade in on scroll (see RevealOnScroll)
};

// A full-width page section with the standard width and vertical rhythm.
export function Section({
  spacing: size = "lg",
  ruleTop = false,
  dark = false,
  className = "",
  containerClassName = "",
  reveal = false,
  children,
  ...props
}: Props) {
  const tone = dark ? "bg-brown text-white" : "";
  const rule = ruleTop ? (dark ? "border-t border-brown-400" : "border-t border-line") : "";
  return (
    <section
      className={`${spacing[size]} ${tone} ${rule} ${className}`}
      data-reveal={reveal ? "" : undefined}
      {...props}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
