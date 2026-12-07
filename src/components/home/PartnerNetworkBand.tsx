import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ecosystemTotal } from "@/lib/partners";
import { pages } from "@/lib/site";

// Dark band linking to the Partners page. The count comes from the partner data.
export function PartnerNetworkBand() {
  return (
    <section className="bg-brown pt-20 pb-[88px] text-white" data-reveal="">
      <Container className="grid items-end gap-x-16 gap-y-8 md:grid-cols-[1.2fr_1fr]">
        <h2 className="text-[clamp(32px,4.2vw,60px)] leading-none font-bold tracking-[-2px] text-pretty">
          You join a coalition of {ecosystemTotal} organisations, not just a programme.
        </h2>
        <div className="flex flex-col items-start gap-5">
          <p className="max-w-[30em] text-[17px] leading-[1.55] text-sand">
            Governments set standards, industry associations bring mills together, laboratories
            test, suppliers deliver premix and equipment. As a member, every one of them is working
            for your mill.
          </p>
          <ButtonLink href={pages.partners.href} variant="outlineLight" size="compact">
            See who works in your country
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
