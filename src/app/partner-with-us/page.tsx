import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { FieldGrid, FormFooter } from "@/components/forms/Fields";
import { FormIntro, SentMessage } from "@/components/forms/SentMessage";
import { SentSwitch, SubmitButton, SubmitForm } from "@/components/forms/SubmitForm";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import { submitPartner } from "@/app/actions/forms";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/Typography";
import { partnerCommitments, partnerWhy } from "@/lib/content";
import { partnerFields } from "@/lib/forms";
import { emails, pages } from "@/lib/site";

export const metadata: Metadata = pageMetadata(pages.partnerWithUs);

export default function PartnerWithUsPage() {
  return (
    <SentSwitch
      sent={
        <SentMessage
          kicker="Enquiry sent"
          title="Thank you. The partnerships lead will reply within 5 working days."
          text="In the meantime, the Impact page shows the latest results by country and food."
          actions={
            <>
              <ButtonLink href={pages.impact.href} size="lg">
                See the results
              </ButtonLink>
              <TextLink href={pages.partners.href}>Back to Partners</TextLink>
            </>
          }
        />
      }
    >
      <FormIntro
        kicker="Partner with us"
        title="900+ mills in 8 countries are moving to fortified food. Supply them."
        text="Strategic Fortification Partners bring premix, equipment, testing, finance or nutrition science to member mills. In return they reach qualified buyers through country teams who already know each mill."
      />

      <Section spacing="md" reveal>
        <SectionHeading className="mb-8">Why companies partner with M4N</SectionHeading>
        <ol className="border-t border-line">
          {partnerWhy.map((w, i) => (
            <li
              key={w.title}
              className="grid gap-x-8 gap-y-3 border-b border-line py-6 md:grid-cols-[48px_minmax(200px,.8fr)_minmax(0,1.6fr)]"
            >
              <div className="pt-1 text-[15px] font-semibold text-brown-500">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="text-[22px] font-bold tracking-[-.4px] text-black">{w.title}</h3>
              <p className="max-w-[40em] leading-[1.55]">{w.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section dark spacing="md" reveal containerClassName="grid items-start gap-x-16 gap-y-8 md:grid-cols-2">
        <div>
          <SectionHeading className="mb-4 text-white">
            What a Strategic Fortification Partner commits
          </SectionHeading>
          <p className="max-w-[30em] leading-[1.55] text-sand">
            Partnership is a two-way agreement reviewed each year. The exact mix depends on what your
            organisation does.
          </p>
        </div>
        <ul className="border-t-2 border-white">
          {partnerCommitments.map((c) => (
            <li
              key={c}
              className="grid grid-cols-[20px_minmax(0,1fr)] gap-3.5 border-b border-brown-400 py-[18px] text-[17px] leading-normal"
            >
              <span className="mt-[13px] h-0.5 w-2.5 bg-lime" aria-hidden="true" />
              <span>{c}</span>
            </li>
          ))}
        </ul>
      </Section>

      <section id="partner-form" className="pt-[88px] pb-[120px]">
        <Container className="grid items-start gap-x-20 gap-y-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
          <div className="md:sticky md:top-24">
            <SectionHeading className="mb-4">Start the conversation</SectionHeading>
            <p className="mb-6 max-w-[28em] leading-[1.55]">
              Tell us what you do and where. The partnerships lead replies within 5 working days with a
              proposed call.
            </p>
            <div className="border-t border-line pt-4 text-[15px] leading-relaxed">
              <div className="font-semibold text-black">Partnerships lead</div>
              <div className="text-brown-500">Millers for Nutrition</div>
              <a href={`mailto:${emails.partnerships}`} className="font-semibold">
                {emails.partnerships}
              </a>
            </div>
          </div>

          <SubmitForm action={submitPartner} className="flex flex-col gap-[22px]">
            <FieldGrid fields={partnerFields} prefix="p" />
            <FormFooter>
              <SubmitButton size="lg" className="border-2 border-orange hover:border-brown">
                Send enquiry
              </SubmitButton>
              <p className="max-w-[34em] text-sm text-brown-500">
                We use your details only to reply to this enquiry.
              </p>
            </FormFooter>
          </SubmitForm>
        </Container>
      </section>
    </SentSwitch>
  );
}
