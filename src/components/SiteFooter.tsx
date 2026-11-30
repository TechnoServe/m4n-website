import Image from "next/image";
import Link from "next/link";
import { footerNav, pages, type SiteLink } from "@/lib/site";

const linkClass = "py-1 text-base text-sand no-underline hover:text-white";

function FooterLink({ link }: { link: SiteLink }) {
  if (link.pending) {
    return <span className={linkClass}>{link.label}</span>;
  }
  if (link.external) {
    return (
      <a href={link.href} target="_blank" rel="noopener" className={linkClass}>
        {link.label}
      </a>
    );
  }
  return (
    <Link href={link.href} className={linkClass}>
      {link.label}
    </Link>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-brown pt-[72px] pb-7 text-white">
      <div className="mx-auto max-w-site px-6">
        <div className="grid gap-10 border-b border-brown-700 pb-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <Link href={pages.home.href} className="mb-5 inline-block">
              <Image
                src="/m4n-logo.svg"
                alt="Millers for Nutrition"
                width={118}
                height={42}
                className="h-11 w-auto"
              />
            </Link>
            <p className="max-w-[26em] text-base leading-relaxed text-stone">
              A global coalition supporting millers to make food fortification a
              business advantage.
            </p>
          </div>

          {footerNav.map((col) => (
            <nav key={col.heading} aria-label={col.heading} className="flex flex-col gap-0.5">
              <h2 className="mb-3.5 text-[13px] font-semibold tracking-[.14em] text-stone uppercase">
                {col.heading}
              </h2>
              {col.links.map((link) => (
                <FooterLink key={link.label} link={link} />
              ))}
            </nav>
          ))}
        </div>

        <div className="flex flex-wrap justify-between gap-x-8 gap-y-2.5 pt-5 text-[15px] text-stone">
          <span className="flex flex-wrap gap-x-10 gap-y-2">
            <span>
              Implemented by <strong className="font-semibold text-sand">TechnoServe</strong>
            </span>
            <span>
              Supported by <strong className="font-semibold text-sand">Gates Foundation</strong>
            </span>
          </span>
          <span>© {new Date().getFullYear()} Millers for Nutrition</span>
        </div>
      </div>
    </footer>
  );
}
