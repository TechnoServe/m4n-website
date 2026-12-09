"use client";

import {
  createContext,
  useActionState,
  useContext,
  useEffect,
  useState,
  type ComponentProps,
  type ReactNode,
} from "react";
import { useFormStatus } from "react-dom";
import { Button, type ButtonStyleProps } from "@/components/ui/Button";
import type { FormResult } from "@/lib/form-validation";
import { spamTrapName } from "@/lib/forms";

// Public forms (Join, Partner with us, newsletter): answers go to a server action in
// src/app/actions/forms.ts, which checks them and hands them to deliver() in src/lib/delivery.ts.

export type FormAction = (previous: FormResult, data: FormData) => Promise<FormResult>;

const MarkSent = createContext<() => void>(() => {});

// Shows `children` until a SubmitForm inside it is accepted, then shows `sent`.
export function SentSwitch({ children, sent }: { children: ReactNode; sent: ReactNode }) {
  const [isSent, setIsSent] = useState(false);

  useEffect(() => {
    if (isSent) window.scrollTo({ top: 0 });
  }, [isSent]);

  if (isSent) return sent;
  return <MarkSent.Provider value={() => setIsSent(true)}>{children}</MarkSent.Provider>;
}

// Spam bots fill in every field they find in the page code, including this one.
// The `hidden` attribute keeps it invisible to people and screen readers even if the stylesheet
// has not loaded, so it can never show on the page.
export function SpamTrap() {
  return (
    <div hidden>
      <input type="text" name={spamTrapName} tabIndex={-1} autoComplete="off" defaultValue="" />
    </div>
  );
}

// What went wrong, with links to each answer that needs checking.
export function FormProblems({ result }: { result: FormResult }) {
  if (!result || result.ok) return null;
  return (
    <div role="alert" className="border-l-4 border-orange bg-sand px-5 py-4 text-[15px] leading-normal">
      <p className="font-semibold text-black">{result.message}</p>
      {result.problems.length > 0 && (
        <ul className="mt-2 flex flex-col gap-1">
          {result.problems.map((p) => (
            <li key={p.name}>
              <a href={`#${p.name}`}>{p.label}</a>: {p.message}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// <form> that sends its answers to `action` and switches the surrounding SentSwitch to "sent".
export function SubmitForm({
  action,
  children,
  ...props
}: Omit<ComponentProps<"form">, "action" | "onSubmit"> & { action: FormAction }) {
  const markSent = useContext(MarkSent);
  const [result, formAction] = useActionState(action, null);

  useEffect(() => {
    if (result?.ok) markSent();
  }, [result, markSent]);

  return (
    <form action={formAction} {...props}>
      <SpamTrap />
      <FormProblems result={result} />
      {children}
    </form>
  );
}

// Submit button that shows "Sending…" and blocks double sends while the form is on its way.
export function SubmitButton({
  children,
  className = "",
  ...style
}: ButtonStyleProps & { children: ReactNode; className?: string }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} aria-disabled={pending} className={`disabled:cursor-wait disabled:opacity-70 ${className}`} {...style}>
      {pending ? "Sending…" : children}
    </Button>
  );
}
