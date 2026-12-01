import Image from "next/image";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import { Kicker } from "@/components/ui/Typography";
import { pages } from "@/lib/site";

export function HomeHero() {
  return (
    <section className="border-b border-line">
      <div className="mx-auto grid max-w-site md:grid-cols-[1.05fr_1fr]">
        <div className="flex flex-col justify-center px-6 pt-[72px] pb-16 md:pr-10">
          <Kicker className="mb-5">Millers for Nutrition · 8 countries · 4 staple foods</Kicker>
          <h1 className="mb-6 text-[clamp(42px,6vw,84px)] leading-[.96] font-bold tracking-[-3px] text-pretty text-black">
            Good for business.
            <br />
            Great for people.
          </h1>
          <p className="mb-8 max-w-[28em] text-xl leading-[1.45]">
            Fortified flour, oil, rice and sugar help your mill sell more, win buyer trust and
            reach new markets. We give you the testing, expert help and recognition to get there.
            Free.
          </p>
          <div className="mb-10 flex flex-wrap items-center gap-5">
            <ButtonLink href={pages.join.href} size="lg">
              {pages.join.label}
            </ButtonLink>
            <TextLink href={pages.impact.href}>See the results</TextLink>
          </div>
          <p className="max-w-[40em] border-t border-line pt-3.5 text-sm text-brown-500">
            M4N is a coalition of mills that add vitamins and minerals to everyday staple foods,
            implemented by TechnoServe with support from the Gates Foundation.
          </p>
        </div>

        <div className="relative min-h-[420px] border-line max-md:border-t md:border-l">
          <Image
            src="/images/mill-worker.png"
            alt="A miller checking fortified flour on the production line"
            fill
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
