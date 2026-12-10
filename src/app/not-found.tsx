import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { Kicker } from "@/components/ui/Typography";
import { notFoundText } from "@/lib/content";
import { pages } from "@/lib/site";

// Shown for any address that does not exist (for example links to pages of the old website).
export default function NotFound() {
  return (
    <Section>
      <Kicker>{notFoundText.kicker}</Kicker>
      <h1 className="mb-5 text-[clamp(36px,5vw,64px)] leading-none font-bold tracking-[-2px] text-black">
        {notFoundText.title}
      </h1>
      <p className="mb-8 max-w-[34em] text-lg leading-[1.55]">{notFoundText.text}</p>
      <div className="flex flex-wrap items-center gap-4">
        <ButtonLink href={pages.home.href}>Go to the home page</ButtonLink>
        <ButtonLink href={pages.contact.href} variant="outline">
          {pages.contact.label}
        </ButtonLink>
      </div>
    </Section>
  );
}
