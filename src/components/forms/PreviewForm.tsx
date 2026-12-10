"use client";

import type { ComponentProps } from "react";

// Sign in only: a form that checks required fields in the browser and sends nothing.
// Signing in comes with the workplan item "Connect authentication and member routes".
export function PreviewForm(props: Omit<ComponentProps<"form">, "onSubmit">) {
  return <form {...props} onSubmit={(e) => e.preventDefault()} />;
}
