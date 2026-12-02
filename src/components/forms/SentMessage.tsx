import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Typography";

type Props = { kicker: string; title: string; text: string; actions: ReactNode };

// Thank-you view shown after a form is sent.
export function SentMessage({ kicker, title, text, actions }: Props) {
  return (
    <section className="pt-24 pb-[120px]">
      <Container className="grid items-end gap-x-16 gap-y-10 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <div>
          <Kicker className="mb-4">{kicker}</Kicker>
          <h1 className="mb-6 text-[clamp(40px,5.5vw,76px)] leading-[.98] font-bold tracking-[-2.5px] text-pretty text-black">
            {title}
          </h1>
          <p className="max-w-[34em] text-[17px] leading-[1.55]">{text}</p>
        </div>
        <div className="flex flex-col items-start gap-3">{actions}</div>
      </Container>
    </section>
  );
}

// Page intro used above the Join and Partner forms: title left, short text right.
export function FormIntro({ kicker, title, text }: { kicker: string; title: string; text: string }) {
  return (
    <section className="border-b border-line">
      <Container className="grid items-end gap-x-16 gap-y-8 pt-16 pb-12 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <div>
          <Kicker className="mb-4">{kicker}</Kicker>
          <h1 className="text-[clamp(40px,5.5vw,76px)] leading-[.98] font-bold tracking-[-2.5px] text-pretty text-black">
            {title}
          </h1>
        </div>
        <p className="max-w-[30em] text-[17px] leading-[1.55]">{text}</p>
      </Container>
    </section>
  );
}
