"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { Kicker } from "@/components/ui/Typography";

// Newsletter sign-up shown on every page (in the root layout).
// The form is not connected yet: workplan row 41 connects it to the newsletter service.
export function NewsletterBand() {
  const [subscribed, setSubscribed] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubscribed(true);
  }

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

      <form id="newsletter" onSubmit={onSubmit} className="flex flex-wrap items-stretch gap-3">
        <label htmlFor="nl-email" className="sr-only">
          Email address
        </label>
        <input
          id="nl-email"
          name="email"
          type="email"
          required
          placeholder="your@email.com"
          className="min-h-14 min-w-[220px] flex-1 rounded-control border-2 border-brown bg-white px-[18px] text-base text-brown"
        />
        <Button type="submit" size="lg" className="border-2 border-orange hover:border-brown">
          {subscribed ? "Thank you" : "Subscribe"}
        </Button>
      </form>
    </Section>
  );
}
