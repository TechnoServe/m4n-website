// Updates page content: news, events and resource library.
// These are the design's sample entries (M4N Website_vShareable). Replace with live content.
// Leave `href` empty until the story or file address is known; the link is then hidden.

export type ArticleType = "News" | "Case study";

export type Article = {
  type: ArticleType;
  title: string;
  country: string;
  date: string;
  desc: string;
  image: string;
  href?: string;
};

// Newest first: the first story matching the filter is shown as the lead story.
export const articles: Article[] = [
  {
    type: "News",
    title: "Millers for Nutrition at the Hamburg Sustainability Conference",
    country: "Global",
    date: "Q3 2026",
    desc: "The coalition presented how private mills can carry fortification at scale.",
    image: "/images/photo-hamburg.jpg",
  },
  {
    type: "Case study",
    title: "Shyamatara Rice Mills: first to sell fortified rice on the open market",
    country: "India",
    date: "Q3 2026",
    desc: "How one mill became the first to sell fortified rice commercially.",
    image: "/images/grain-hand.jpg",
  },
  {
    type: "News",
    title: "Tanzania's fortification push: what millers need to know",
    country: "Tanzania",
    date: "Q2 2026",
    desc: "How Tanzania's milling sector is moving faster on fortification compliance.",
    image: "/images/mill-worker.jpg",
  },
  {
    type: "News",
    title: "Bangladesh Conclave 2026: millers and regulators set the pace",
    country: "Bangladesh",
    date: "Q2 2026",
    desc: "Millers, regulators and partners align on next steps for rice fortification.",
    image: "/images/photo-family.jpg",
  },
  {
    type: "Case study",
    title: "Moshono Millers: training teams to answer the fortification question",
    country: "Tanzania",
    date: "Q2 2026",
    desc: "How training equipped sales teams and grew the customer base.",
    image: "/images/video-thumb.jpg",
  },
  {
    type: "News",
    title: "Three fortified rice brands launch in Uttar Pradesh",
    country: "India",
    date: "Q2 2026",
    desc: "Three brands now sell fortified rice commercially in the state.",
    image: "/images/cooking-oil.jpg",
  },
  {
    type: "News",
    title: "Panchamrutha Industries launches fortified rice",
    country: "India",
    date: "Q2 2026",
    desc: "A fortified rice line enriched with nine micronutrients.",
    image: "/images/boy-chapati.jpg",
  },
];

export const articleFilters = ["All", "News", "Case study"] as const;

export type EventKind = "Partners" | "Webinar" | "Event" | "Milestone" | "Training";

export type CoalitionEvent = {
  date: string; // YYYY-MM-DD, local to the venue
  time: string;
  title: string;
  place: string;
  kind: EventKind;
};

export const events: CoalitionEvent[] = [
  { date: "2026-11-04", time: "09:00", title: "SFP collective call", place: "Online", kind: "Partners" },
  {
    date: "2026-11-18",
    time: "14:00",
    title: "Webinar: premix quality for wheat millers",
    place: "Online",
    kind: "Webinar",
  },
  { date: "2026-11-26", time: "10:00", title: "KMFI 2026 results launch", place: "Nairobi", kind: "Event" },
  {
    date: "2026-12-01",
    time: "All day",
    title: "Phase 2 of Millers for Nutrition begins",
    place: "All countries",
    kind: "Milestone",
  },
  {
    date: "2026-12-10",
    time: "11:00",
    title: "Rice fortification clinic for new members",
    place: "Dhaka",
    kind: "Training",
  },
  { date: "2027-01-21", time: "09:30", title: "Country team open hours", place: "Online", kind: "Webinar" },
];

// Colour of each kind of event in the calendar and list.
export const eventKindClass: Record<EventKind, string> = {
  Partners: "bg-lime",
  Webinar: "bg-white",
  Event: "bg-orange",
  Milestone: "bg-magenta",
  Training: "bg-stone",
};

export type ResourceType = "Report" | "Standard" | "Guide";

export type Resource = {
  title: string;
  type: ResourceType;
  country: string;
  date: string;
  format: string;
  href?: string;
};

export const resources: Resource[] = [
  {
    title: "Millers for Nutrition annual results 2025",
    type: "Report",
    country: "All countries",
    date: "Mar 2026",
    format: "PDF",
  },
  {
    title: "Fortification standards summary: wheat flour, maize flour, oil, rice",
    type: "Standard",
    country: "All countries",
    date: "Jan 2026",
    format: "PDF",
  },
  {
    title: "Premix handling and storage guide for mills",
    type: "Guide",
    country: "All countries",
    date: "Nov 2025",
    format: "PDF",
  },
  {
    title: "Kenya Millers Fortification Index 2025 report",
    type: "Report",
    country: "Kenya",
    date: "Nov 2025",
    format: "PDF",
  },
  { title: "Nigeria MFI 2025 results", type: "Report", country: "Nigeria", date: "Oct 2025", format: "PDF" },
  {
    title: "Membership criteria and benefits by level",
    type: "Guide",
    country: "All countries",
    date: "Sep 2025",
    format: "PDF",
  },
  {
    title: "Bangladesh rice kernel fortification standard (BDS)",
    type: "Standard",
    country: "Bangladesh",
    date: "Jun 2025",
    format: "PDF",
  },
  {
    title: "Sales toolkit: explaining fortification to buyers",
    type: "Guide",
    country: "All countries",
    date: "May 2025",
    format: "PPTX",
  },
];

export const resourceFilters: { value: "All" | ResourceType; label: string }[] = [
  { value: "All", label: "All" },
  { value: "Report", label: "Reports" },
  { value: "Standard", label: "Standards" },
  { value: "Guide", label: "Guides" },
];
