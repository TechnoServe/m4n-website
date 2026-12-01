// Results figures shown on Home and Impact.
// These are the design's figures; replace them with sourced data when available
// (the public KPI connection is planned separately). Leave lastUpdated/source empty
// to hide the "Updated" line.

export type Food = "flour" | "oil" | "rice" | "sugar";

export const foods: { key: Food | "all"; label: string }[] = [
  { key: "all", label: "All foods" },
  { key: "flour", label: "Flour" },
  { key: "oil", label: "Oil" },
  { key: "rice", label: "Rice" },
  { key: "sugar", label: "Sugar" },
];

export const foodColors: Record<Food | "all", string> = {
  all: "var(--color-brown)",
  flour: "var(--color-orange)",
  oil: "var(--color-lime)",
  rice: "var(--color-magenta)",
  sugar: "var(--color-yellow)",
};

export type Kpi = { n: string; unit: string; label: string; note: string };

export const results = {
  lastUpdated: "",
  source: "",
  kpis: [
    {
      n: "780",
      unit: "million people",
      label: "Reached with adequately fortified food",
      note: "Modeled estimate, all food vehicles",
    },
    {
      n: "900+",
      unit: "member mills",
      label: "In 8 countries",
      note: "Sum of registered mills by country, all levels",
    },
    {
      n: "62%",
      unit: "of output",
      label: "Member output meeting the national standard",
      note: "Latest test round, partner laboratories",
    },
  ] satisfies Kpi[],
  // People reached (millions) by country and food
  reach: {
    Nigeria: { flour: 120, oil: 95, rice: 12, sugar: 40 },
    Indonesia: { flour: 100, oil: 60, rice: 3 },
    India: { flour: 30, oil: 75, rice: 22 },
    Pakistan: { flour: 50, oil: 34, rice: 0 },
    Bangladesh: { flour: 10, oil: 45, rice: 15 },
    Tanzania: { flour: 28, oil: 22, rice: 0 },
    Kenya: { flour: 32, oil: 18, rice: 0 },
    Ethiopia: { flour: 4, oil: 6, rice: 0 },
  } as Record<string, Partial<Record<Food, number>>>,
  // Member mills by country
  mills: {
    Pakistan: 453,
    India: 175,
    Tanzania: 81,
    Ethiopia: 63,
    Kenya: 57,
    Nigeria: 45,
    Bangladesh: 29,
    Indonesia: 28,
  } as Record<string, number>,
  // [country, food, % mills recruited, % output adequately fortified (null = no test data)]
  matrix: [
    ["Bangladesh", "Edible oil", 48, 95],
    ["Bangladesh", "Rice", 10, null],
    ["Ethiopia", "Edible oil", 92, 40],
    ["Ethiopia", "Wheat flour", 58, 26],
    ["India", "Edible oil", 88, 30],
    ["India", "Rice", 12, null],
    ["Indonesia", "Wheat flour", 90, 92],
    ["Indonesia", "Edible oil", 0, null],
    ["Kenya", "Edible oil", 90, 63],
    ["Kenya", "Maize flour", 98, 81],
    ["Kenya", "Wheat flour", 95, 67],
    ["Nigeria", "Edible oil", 92, 96],
    ["Nigeria", "Wheat flour", 100, 57],
    ["Nigeria", "Rice", 8, null],
    ["Nigeria", "Sugar", 85, 72],
    ["Pakistan", "Edible oil", 93, 64],
    ["Tanzania", "Edible oil", 97, 58],
    ["Tanzania", "Maize flour", 100, null],
    ["Tanzania", "Wheat flour", 100, 80],
  ] as [string, string, number, number | null][],
};

// People reached by country for one food (or all foods), largest first.
export function reachByCountry(food: Food | "all") {
  return Object.entries(results.reach)
    .map(([name, r]) => ({
      name,
      value:
        food === "all"
          ? Object.values(r).reduce((n, v) => n + (v ?? 0), 0)
          : (r[food] ?? 0),
    }))
    .filter((row) => row.value > 0)
    .sort((a, b) => b.value - a.value);
}
