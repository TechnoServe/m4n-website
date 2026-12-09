import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { FieldGroupSet, FormFooter } from "@/components/forms/Fields";
import { FormIntro, SentMessage } from "@/components/forms/SentMessage";
import { SentSwitch, SubmitButton, SubmitForm } from "@/components/forms/SubmitForm";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import { submitJoin } from "@/app/actions/forms";
import { Container } from "@/components/ui/Container";
import { SiteLinkTo } from "@/components/ui/SiteLinkTo";
import { joinNext, whoCanJoin } from "@/lib/content";
import { joinGroups } from "@/lib/forms";
import { external, pages } from "@/lib/site";

export const metadata: Metadata = pageMetadata(pages.join);

const asideHeading = "mb-4 border-b border-line pb-3 text-[15px] font-semibold text-brown-500";

export default function JoinPage() {
  const questionCount = joinGroups.reduce((n, g) => n + g.fields.length, 0);

  return (
    <SentSwitch
      sent={
        <SentMessage
          kicker="Application sent"
          title="Thank you. Your country team will call within 5 working days."
          text="A confirmation has gone to your email. In the meantime, the Knowledge Hub courses are open to everyone."
          actions={
            <>
              {!external.knowledgeHub.pending && (
                <ButtonLink href={external.knowledgeHub.href} size="lg">
                  Browse the Knowledge Hub
                </ButtonLink>
              )}
              <TextLink href={pages.home.href}>Back to home</TextLink>
            </>
          }
        />
      }
    >
      <FormIntro
        kicker="Join M4N · Free · About 5 minutes"
        title="Tell us about your mill"
        text={`${questionCount} questions. No documents needed now. Your country team calls within 5 working days to confirm your mill, tell you which level you qualify for and plan the first visit.`}
      />

      <section className="pt-16 pb-24">
        <Container className="grid items-start gap-x-20 gap-y-12 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <SubmitForm action={submitJoin} className="flex flex-col gap-14">
            {joinGroups.map((g, i) => (
              <FieldGroupSet key={g.title} group={g} n={i + 1} prefix="j" />
            ))}
            <FormFooter>
              <SubmitButton size="lg" className="border-2 border-orange hover:border-brown">
                Send application
              </SubmitButton>
              <p className="max-w-[34em] text-sm text-brown-500">
                We use your details only to contact you about membership. See the{" "}
                <SiteLinkTo link={external.privacyPolicy} className="text-brown-500" />.
              </p>
            </FormFooter>
          </SubmitForm>

          <aside className="flex flex-col gap-8 md:sticky md:top-24">
            <div>
              <h2 className={asideHeading}>What happens next</h2>
              <ol className="flex flex-col gap-3.5">
                {joinNext.map((s, i) => (
                  <li key={s.title} className="grid grid-cols-[32px_minmax(0,1fr)] gap-3 text-[15px] leading-normal">
                    <span className="font-bold text-black">{i + 1}</span>
                    <span>
                      <strong className="font-semibold text-black">{s.title}</strong>
                      <br />
                      {s.text}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h2 className={asideHeading}>Who can join</h2>
              <p className="text-[15px] leading-[1.55]">{whoCanJoin}</p>
            </div>
            <div>
              <h2 className={asideHeading}>Rather talk first?</h2>
              <p className="mb-3 text-[15px] leading-[1.55]">
                Your country team can take the application over the phone or WhatsApp.
              </p>
              <Link href={pages.contact.href} className="text-[15px] font-semibold">
                Country team contacts
              </Link>
            </div>
          </aside>
        </Container>
      </section>
    </SentSwitch>
  );
}
