import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { Kicker } from "@/components/ui/Typography";
import { emails, pages } from "@/lib/site";

export const metadata: Metadata = pageMetadata(pages.contact);

export default function ContactPage() {
  return (
    <Section>
      <Kicker>Contact</Kicker>
      <h1 className="mb-5 text-[clamp(36px,5vw,64px)] leading-none font-bold tracking-[-2px] text-black">
        Get in touch
      </h1>
      <p className="mb-6 max-w-[34em] text-lg leading-[1.55]">
        For membership, partnerships or press, write to the coalition and the right country team will
        reply within 5 working days.
      </p>
      <a
        href={`mailto:${emails.general}`}
        className="mb-8 inline-block text-[clamp(20px,2.4vw,30px)] font-bold tracking-[-.5px] break-all text-black"
      >
        {emails.general}
      </a>
      <div>
        <ButtonLink href={pages.home.href} variant="outline" size="compact">
          Back to home
        </ButtonLink>
      </div>
    </Section>
  );
}
