import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/Typography";

// Featured member: photo, quote, name and one result.
const story = {
  image: "/images/gaddafi-mohammed.jpg",
  imageAlt: "Gaddafi Mohammed in the packing hall at Mombasa Maize Millers",
  meta: "Member since 2023 · Kenya · Maize flour",
  quote:
    "Buyers ask for proof. With M4N testing we can show them the numbers, and that has opened doors for us.",
  name: "Gaddafi Mohammed",
  company: "Mombasa Maize Millers",
  figure: "9 of 9",
  figureLabel: "tests at standard, 2026",
};

export function MillerStory() {
  return (
    <section className="pt-24" data-reveal="">
      <Container>
        <figure className="grid border border-line md:grid-cols-2">
          <div className="relative min-h-[360px]">
            <Image
              src={story.image}
              alt={story.imageAlt}
              fill
              sizes="(min-width: 768px) 640px, 100vw"
              className="object-cover object-top"
            />
          </div>
          <div className="flex flex-col justify-between gap-8 border-line p-[clamp(28px,4vw,56px)] max-md:border-t md:border-l">
            <div>
              <Kicker className="mb-5">{story.meta}</Kicker>
              <blockquote className="text-[clamp(22px,2.6vw,34px)] leading-[1.25] font-semibold tracking-[-.6px] text-pretty text-black">
                “{story.quote}”
              </blockquote>
            </div>
            <figcaption className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4 border-t border-line pt-5">
              <div>
                <div className="font-bold">{story.name}</div>
                <div className="text-sm text-brown-500">{story.company}</div>
              </div>
              <div className="sm:ml-auto sm:text-right">
                <div className="text-[40px] leading-none font-bold tracking-[-2px] text-orange">
                  {story.figure}
                </div>
                <div className="text-[13px] text-brown-500">{story.figureLabel}</div>
              </div>
            </figcaption>
          </div>
        </figure>
      </Container>
    </section>
  );
}
