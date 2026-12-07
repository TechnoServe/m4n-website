import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { pages } from "@/lib/site";
import { EventsCalendar, UpcomingEventCount } from "@/components/updates/EventsCalendar";
import { NewsList } from "@/components/updates/NewsList";
import { ResourceLibrary } from "@/components/updates/ResourceLibrary";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { DisplayHeading, Kicker } from "@/components/ui/Typography";
import { articles, resources } from "@/lib/updates";

export const metadata: Metadata = pageMetadata(pages.updates);

const jumpLink =
  "flex items-baseline justify-between gap-3 py-5 text-brown no-underline border-line";
const jumpLinkRule = "max-md:border-b md:border-r";
const jumpCount = "text-sm font-semibold whitespace-nowrap text-brown-500";

export default function UpdatesPage() {
  return (
    <>
      <section className="border-b border-line">
        <Container className="pt-16">
          <Kicker className="mb-4">Updates · News, events and resources</Kicker>
          <DisplayHeading className="mb-10 max-w-[14em]">
            What is happening across the coalition
          </DisplayHeading>
          <nav aria-label="On this page" className="grid border-t border-line md:grid-cols-3">
            <a href="#news" className={`${jumpLink} ${jumpLinkRule} md:pr-6`}>
              <span className="text-xl font-bold">News and stories</span>
              <span className={jumpCount}>{articles.length} stories</span>
            </a>
            <a href="#events" className={`${jumpLink} ${jumpLinkRule} md:px-6`}>
              <span className="text-xl font-bold">Events</span>
              <span className={jumpCount}>
                <UpcomingEventCount />
              </span>
            </a>
            <a href="#documents" className={`${jumpLink} md:pl-6`}>
              <span className="text-xl font-bold">Resource library</span>
              <span className={jumpCount}>
                {resources.length} resources
              </span>
            </a>
          </nav>
        </Container>
      </section>

      <Section id="news" spacing="md" className="scroll-mt-20" reveal>
        <NewsList />
      </Section>

      <Section id="events" dark spacing="md" className="scroll-mt-20">
        <EventsCalendar />
      </Section>

      <Section id="documents" spacing="md" className="scroll-mt-20" reveal>
        <ResourceLibrary />
      </Section>
    </>
  );
}
