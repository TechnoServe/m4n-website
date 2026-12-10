// Single list of public views (workplan item "Build all proposed public pages and views", current design).
// Header, footer and pages all read from here, so add or rename pages in one place.

export type SiteLink = {
  href: string;
  label: string;
  external?: boolean;
  pending?: boolean; // address not yet available; shown as plain text until added
};

export type SitePage = SiteLink & {
  description: string; // shown under the title in search results and link previews (about 150 characters)
};

export const pages = {
  home: {
    href: "/",
    label: "Home",
    description:
      "A coalition of mills that add vitamins and minerals to everyday staple foods. Free testing, expert help and recognition for mills in 8 countries.",
  },
  impact: {
    href: "/impact",
    label: "Impact",
    description:
      "How many people member mills reach with fortified food, by country and food, and how the coalition estimates reach.",
  },
  membership: {
    href: "/membership",
    label: "Membership",
    description:
      "Testing, expert help and recognition for your mill at no cost. Most mills qualify for Free Access straight away and move up as quality improves.",
  },
  partners: {
    href: "/partners",
    label: "Partners",
    description:
      "Governments, industry associations, laboratories and suppliers in 8 countries that work with Millers for Nutrition around the mill.",
  },
  updates: {
    href: "/updates",
    label: "Updates",
    description:
      "News, case studies, events and resources from across the Millers for Nutrition coalition.",
  },
  about: {
    href: "/about",
    label: "About",
    description:
      "Millers for Nutrition works with mills in 8 countries that fortify staple foods. Implemented by TechnoServe, funded by the Gates Foundation.",
  },
  join: {
    href: "/join",
    label: "Join M4N",
    description:
      "Apply to join Millers for Nutrition. Membership is free for mills in 8 countries and the application takes about 5 minutes.",
  },
  signIn: {
    href: "/sign-in",
    label: "Sign in",
    description: "Sign in to your Millers for Nutrition dashboard.",
  },
  partnerWithUs: {
    href: "/partner-with-us",
    label: "Partner with us",
    description:
      "Strategic Fortification Partners bring premix, equipment, testing, finance or nutrition science to 900+ member mills in 8 countries.",
  },
  contact: {
    href: "/contact",
    label: "Contact",
    description: "Contact the Millers for Nutrition team about membership, partnerships or press.",
  },
} satisfies Record<string, SitePage>;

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
  forgotPassword: { href: "#", label: "Forgot password?", pending: true }, // comes with sign-in ("Connect authentication and member routes")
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

// Email addresses shown on the site. One shared M4N inbox for now (confirmed by Katie, Dec 2026);
// give partnerships its own address here if the team creates one.
export const emails = {
  general: "millersfornutrition@tns.org",
  partnerships: "millersfornutrition@tns.org",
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
