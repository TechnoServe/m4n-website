// Impact page content. Chapter figures come from the design; replace with
// sourced data together with results.ts. Leave `text` empty until the approved
// wording is ready (workplan item "Add approved content"); empty text is not shown.

export type ChartMode = "reach" | "mills" | "quality";

export type Chapter = {
  key: ChartMode;
  kicker: string;
  n: string;
  unit: string;
  title: string;
  text: string;
  meta: string;
};

export const chapters: Chapter[] = [
  {
    key: "reach",
    kicker: "01 · People",
    n: "780",
    unit: "million people",
    title: "Fed with fortified food from member mills, every day",
    text: "",
    meta: "Modeled estimate",
  },
  {
    key: "mills",
    kicker: "02 · Mills",
    n: "900+",
    unit: "member mills",
    title: "Chose to fortify, across 8 countries",
    text: "",
    meta: "Member register",
  },
  {
    key: "quality",
    kicker: "03 · Quality",
    n: "62%",
    unit: "of member output",
    title: "Meets the national standard, verified by independent labs",
    text: "",
    meta: "Partner laboratory results · latest round",
  },
];

export const chartTitles: Record<ChartMode, (food: string) => string> = {
  reach: (food) => `People reached by country, millions · ${food}`,
  mills: () => "Member mills by country",
  quality: (food) => `Share of output at national standard · ${food}`,
};

export const chartNotes: Record<ChartMode, string> = {
  reach:
    "Reach is a modeled estimate of people consuming adequately fortified food. It cannot be added across food vehicles.",
  mills: "Mills registered with the coalition at any membership level.",
  quality:
    "Average of the latest test results per market. Markets without test data are not shown.",
};

// The food filter applies to these chart modes only
export const modesWithFoodFilter: ChartMode[] = ["reach", "quality"];

export const methodSteps = [
  {
    kicker: "01 · Volume",
    title: "Mills report what they produce",
    text: "Each member mill reports production volumes by food, every reporting round.",
  },
  {
    kicker: "02 · Quality",
    title: "Laboratories test the samples",
    text: "Partner laboratories test the share of that volume that meets the national fortification standard. Only that share counts.",
  },
  {
    kicker: "03 · People",
    title: "Consumption data turns tonnes into people",
    text: "National consumption data converts adequately fortified volume into the number of people it feeds for a year.",
  },
];

export const definitions = [
  {
    term: "Adequately fortified",
    text: "The latest test met the national standard for every required vitamin and mineral.",
  },
  {
    term: "Member mill",
    text: "A mill registered with the coalition at any of the four membership levels.",
  },
  {
    term: "Why foods are not added together",
    text: "The same person may eat fortified flour, oil, rice and sugar. Adding the figures would count them more than once.",
  },
];
