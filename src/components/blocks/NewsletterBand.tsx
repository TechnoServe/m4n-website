"use client";

import { useActionState } from "react";
import { subscribeNewsletter } from "@/app/actions/forms";
import { SpamTrap, SubmitButton } from "@/components/forms/SubmitForm";
import { Section } from "@/components/ui/Section";
import { Kicker } from "@/components/ui/Typography";

// Newsletter sign-up shown on every page (in the root layout).
// The email is checked on the server and handed to deliver() (src/lib/delivery.ts); the workplan
// item "Connect public forms and content services" connects that to the newsletter service.
export function NewsletterBand() {
  const [result, formAction] = useActionState(subscribeNewsletter, null);
  const subscribed = result?.ok === true;
  const problem = result && !result.ok ? (result.problems[0]?.message ?? result.message) : null;

  return (
    <Section
      spacing="sm"
      ruleTop
      aria-label="Newsletter"
      containerClassName="grid items-center gap-x-16 gap-y-6 md:grid-cols-2"
    >
      <div>
        <Kicker className="mb-2.5">Stay connected</Kicker>
        <h2 className="mb-2.5 text-[clamp(26px,3vw,38px)] leading-[1.05] font-bold tracking-[-1px] text-black">
          Get coalition updates in your inbox
        </h2>
        <p className="text-brown-500">
          News, events, case studies and member stories, four times a year. Unsubscribe at any
          time.
        </p>
      </div>

      <form id="newsletter" action={formAction} className="flex flex-wrap items-stretch gap-3">
        <SpamTrap />
        <label htmlFor="nl-email" className="sr-only">
          Email address
        </label>
        <input
          id="nl-email"
          name="email"
          type="email"
          required
          placeholder="your@email.com"
          aria-invalid={problem ? true : undefined}
          aria-describedby={problem ? "nl-problem" : undefined}
          className="min-h-14 min-w-[220px] flex-1 rounded-control border-2 border-brown bg-white px-[18px] text-base text-brown"
        />
        <SubmitButton size="lg" className="border-2 border-orange hover:border-brown">
          {subscribed ? "Thank you" : "Subscribe"}
        </SubmitButton>
        <p role="status" id="nl-problem" className="w-full text-sm empty:hidden">
          {problem}
        </p>
      </form>
    </Section>
  );
}
