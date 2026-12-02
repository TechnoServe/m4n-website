import Link from "next/link";
import type { SiteLink } from "@/lib/site";

// Link from site.ts. Shows plain text while the address is still pending.
export function SiteLinkTo({ link, className = "" }: { link: SiteLink; className?: string }) {
  if (link.pending) return <span className={className}>{link.label}</span>;
  if (link.external) {
    return (
      <a href={link.href} target="_blank" rel="noopener" className={className}>
        {link.label}
      </a>
    );
  }
  return (
    <Link href={link.href} className={className}>
      {link.label}
    </Link>
  );
}
