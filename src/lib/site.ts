// Single list of public views (workplan row 35, current design).
// Header, footer and pages all read from here, so add or rename pages in one place.

export type SiteLink = {
  href: string;
  label: string;
  external?: boolean;
  pending?: boolean; // address not yet available; shown as plain text until added
};

export const pages = {
  home: { href: "/", label: "Home" },
  impact: { href: "/impact", label: "Impact" },
  membership: { href: "/membership", label: "Membership" },
  partners: { href: "/partners", label: "Partners" },
  updates: { href: "/updates", label: "Updates" },
  about: { href: "/about", label: "About" },
  join: { href: "/join", label: "Join M4N" },
  signIn: { href: "/sign-in", label: "Sign in" },
  partnerWithUs: { href: "/partner-with-us", label: "Partner with us" },
  contact: { href: "/contact", label: "Contact" },
} satisfies Record<string, SiteLink>;

export const mainNav: SiteLink[] = [
  pages.impact,
  pages.membership,
  pages.partners,
  pages.updates,
  pages.about,
];

// External links: confirm these addresses before launch
export const external = {
  knowledgeHub: { href: "#", label: "Knowledge Hub", pending: true },
  privacyPolicy: { href: "#", label: "privacy policy", pending: true },
  forgotPassword: { href: "#", label: "Forgot password?", pending: true }, // row 42 (sign-in)
  kmfi: { href: "https://kmfi-ke.org/", label: "KMFI Kenya", external: true },
  mfi: { href: "https://mfi-ng.org/", label: "MFI Nigeria", external: true },
  linkedin: {
    href: "https://www.linkedin.com/company/millers-for-nutrition",
    label: "LinkedIn",
    external: true,
  },
  youtube: {
    href: "https://www.youtube.com/watch?v=dYuDFpEPTVs",
    label: "YouTube",
    external: true,
  },
} satisfies Record<string, SiteLink>;

// Email addresses shown on the site: confirm before launch (the design uses two domains).
export const emails = {
  general: "contact@millersfornutrition.com",
  partnerships: "partners@millersfornutrition.org",
};

export const footerNav: { heading: string; links: SiteLink[] }[] = [
  {
    heading: "Platform",
    links: [external.knowledgeHub, pages.partners, pages.updates, pages.signIn],
  },
  {
    heading: "Coalition",
    links: [
      pages.about,
      pages.membership,
      pages.impact,
      pages.partnerWithUs,
      external.kmfi,
      external.mfi,
    ],
  },
  {
    heading: "Connect",
    links: [
      external.linkedin,
      external.youtube,
      { href: "#newsletter", label: "Newsletter" },
      pages.contact,
    ],
  },
];
