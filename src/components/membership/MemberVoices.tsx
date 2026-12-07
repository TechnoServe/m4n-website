import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/Typography";
import { testimonials } from "@/lib/membership";

// Three member quotes with photos.
export function MemberVoices() {
  return (
    <section className="pb-[88px]" data-reveal="">
      <Container>
        <SectionHeading className="mb-8">Members on what changed</SectionHeading>
        <ul className="grid border-t border-line md:grid-cols-3">
          {testimonials.map((q) => (
            <li
              key={q.name}
              className="flex min-w-0 flex-col border-b border-line pt-7 pb-8 md:px-7 md:first:pl-0 md:last:pr-0 md:[&:not(:last-child)]:border-r"
            >
              <figure className="flex flex-1 flex-col">
                <div className="relative mb-6 h-[220px] bg-stone">
                  <Image
                    src={q.image}
                    alt={q.name}
                    fill
                    sizes="(min-width: 768px) 400px, 100vw"
                    className="object-cover"
                  />
                </div>
                <blockquote className="mb-6 flex-1 text-lg leading-[1.4] font-semibold tracking-[-.3px] text-pretty text-black">
                  “{q.quote}”
                </blockquote>
                <figcaption className="border-t border-line pt-3.5">
                  <div className="text-[15px] font-bold">{q.name}</div>
                  <div className="text-sm text-brown-500">
                    {q.role}, {q.company}
                  </div>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
