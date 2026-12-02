"use client";

import { createContext, useContext, useEffect, useState, type ComponentProps, type ReactNode } from "react";

// Forms are layout only for now: nothing is sent until workplan row 41 connects them.
// Submitting shows the "sent" view from the design so the team can review the flow.

const MarkSent = createContext<() => void>(() => {});

// Shows `children` until a PreviewForm inside it is submitted, then shows `sent`.
export function SentSwitch({ children, sent }: { children: ReactNode; sent: ReactNode }) {
  const [isSent, setIsSent] = useState(false);

  useEffect(() => {
    if (isSent) window.scrollTo({ top: 0 });
  }, [isSent]);

  if (isSent) return sent;
  return <MarkSent.Provider value={() => setIsSent(true)}>{children}</MarkSent.Provider>;
}

// <form> that checks required fields in the browser, then marks the surrounding SentSwitch as sent.
export function PreviewForm(props: Omit<ComponentProps<"form">, "onSubmit">) {
  const markSent = useContext(MarkSent);
  return (
    <form
      {...props}
      onSubmit={(e) => {
        e.preventDefault();
        markSent();
      }}
    />
  );
}
