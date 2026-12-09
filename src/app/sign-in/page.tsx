import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { inputClass } from "@/components/forms/Fields";
import { PreviewForm } from "@/components/forms/PreviewForm";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SiteLinkTo } from "@/components/ui/SiteLinkTo";
import { Kicker } from "@/components/ui/Typography";
import { dashboardRoles } from "@/lib/content";
import { external, pages } from "@/lib/site";

export const metadata: Metadata = pageMetadata(pages.signIn);

// Layout only: signing in comes with the workplan item "Connect authentication and member routes".
export default function SignInPage() {
  return (
    <section className="pt-16 pb-[120px]">
      <Container className="grid items-start gap-x-20 gap-y-12 md:grid-cols-2">
        <div>
          <Kicker className="mb-4">Sign in</Kicker>
          <h1 className="mb-5 text-[clamp(40px,5vw,68px)] leading-[.98] font-bold tracking-[-2.5px] text-pretty text-black">
            Your M4N dashboard
          </h1>
          <p className="mb-8 max-w-[28em] text-[17px] leading-[1.55]">
            One sign-in for everyone. What you see depends on your role.
          </p>
          <dl className="border-t border-line">
            {dashboardRoles.map((r) => (
              <div
                key={r.role}
                className="grid gap-x-6 gap-y-2 border-b border-line-soft py-3.5 text-[15px] leading-normal sm:grid-cols-[minmax(150px,.6fr)_minmax(0,1.4fr)]"
              >
                <dt className="font-semibold text-black">{r.role}</dt>
                <dd className="text-brown-500">{r.text}</dd>
              </div>
            ))}
          </dl>
        </div>

        <PreviewForm className="flex flex-col gap-5 border border-line bg-white p-[clamp(24px,3.5vw,44px)]">
          <div>
            <label htmlFor="si-email" className="mb-2 block text-[15px] font-semibold">
              Email
            </label>
            <input
              id="si-email"
              name="email"
              type="email"
              autoComplete="username"
              required
              placeholder="name@yourmill.com"
              className={inputClass}
            />
          </div>
          <div>
            <div className="mb-2 flex items-baseline justify-between gap-3">
              <label htmlFor="si-pass" className="text-[15px] font-semibold">
                Password
              </label>
              {!external.forgotPassword.pending && (
                <SiteLinkTo link={external.forgotPassword} className="text-sm font-semibold" />
              )}
            </div>
            <input
              id="si-pass"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              className={inputClass}
            />
          </div>
          <label className="inline-flex cursor-pointer items-center gap-2.5 text-[15px]">
            <input type="checkbox" name="remember" className="m-0 size-[18px] accent-brown" />
            Keep me signed in on this device
          </label>
          <Button type="submit" size="lg" className="border-2 border-orange hover:border-brown">
            Sign in
          </Button>
          <p className="mt-1 text-sm leading-relaxed text-brown-500">
            Not a member yet?{" "}
            <Link href={pages.join.href} className="font-semibold">
              Join M4N
            </Link>
            <br />
            Trouble signing in?{" "}
            <Link href={pages.contact.href} className="font-semibold">
              Contact your country team
            </Link>
          </p>
        </PreviewForm>
      </Container>
    </section>
  );
}
