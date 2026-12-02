import Image from "next/image";
import type { ReactNode } from "react";
import { Kicker } from "@/components/ui/Typography";

type Props = {
  kicker: string;
  title: ReactNode;
  lead: ReactNode;
  image: string;
  imageAlt: string;
  actions?: ReactNode;
};

// Page intro with text on the left and a full-height photo on the right.
// Used on Membership and About.
export function SplitHero({ kicker, title, lead, image, imageAlt, actions }: Props) {
  return (
    <section className="border-b border-line">
      <div className="mx-auto grid max-w-site md:grid-cols-[1.05fr_1fr]">
        <div className="flex flex-col justify-center px-6 pt-16 pb-14 md:pr-10">
          <Kicker className="mb-5">{kicker}</Kicker>
          <h1 className="mb-6 text-[clamp(40px,5.5vw,76px)] leading-[.98] font-bold tracking-[-2.5px] text-pretty text-black">
            {title}
          </h1>
          <p className="max-w-[30em] text-[19px] leading-normal">{lead}</p>
          {actions && <div className="mt-8 flex flex-wrap items-center gap-5">{actions}</div>}
        </div>
        <div className="relative min-h-[400px] border-line max-md:border-t md:border-l">
          <Image
            src={image}
            alt={imageAlt}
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
