// Partner data from the design (M4N Website_vShareable, partners-data.js).
// Replace with the confirmed partner list before launch.

export type PartnerType =
  | "Government"
  | "Industry"
  | "Development"
  | "Academic"
  | "Lab"
  | "NGO"
  | "Private"
  | "Consultants"
  | "Other";

export type EcosystemPartner = { name: string; type: PartnerType };

export type StrategicPartner = {
  name: string;
  type: string;
  country: string;
  start: string;
};

export const strategicPartners: StrategicPartner[] = [
  {
    "name": "BASF",
    "type": "Private Sector Companies",
    "country": "Global",
    "start": "Before 2024"
  },
  {
    "name": "Bühler",
    "type": "Private Sector Companies",
    "country": "Global",
    "start": "Q1 2025"
  },
  {
    "name": "dsm-firmenich",
    "type": "Private Sector Companies",
    "country": "Global",
    "start": "Q1 2024"
  },
  {
    "name": "Hexagon",
    "type": "Private Sector Companies",
    "country": "Global",
    "start": "Before 2024"
  },
  {
    "name": "IFC",
    "type": "Development Agencies",
    "country": "Global",
    "start": "Q2 2025"
  },
  {
    "name": "Mühlenchemie",
    "type": "Private Sector Companies",
    "country": "Global",
    "start": "Q1 2024"
  },
  {
    "name": "Piramal",
    "type": "Private Sector Companies",
    "country": "Global",
    "start": "Q2 2024"
  },
  {
    "name": "Sanku",
    "type": "Private Sector Companies",
    "country": "Global",
    "start": "Q1 2025"
  }
];

export const ecosystemByCountry: Record<string, EcosystemPartner[]> = {
  "Bangladesh": [
    {
      "name": "Bangladesh Agricultural University",
      "type": "Academic"
    },
    {
      "name": "Directorate General of Food",
      "type": "Government"
    },
    {
      "name": "Food and Safety Authority",
      "type": "Government"
    },
    {
      "name": "Fortified Rice Mill Association",
      "type": "Industry"
    },
    {
      "name": "BSTI, Ministry of Industries",
      "type": "Government"
    },
    {
      "name": "Flour Mills Owner Association",
      "type": "Industry"
    },
    {
      "name": "National Heart Foundation",
      "type": "NGO"
    }
  ],
  "Ethiopia": [
    {
      "name": "Addis Ababa Consumer Cooperative Commission",
      "type": "Government"
    },
    {
      "name": "Addis Ababa Trade Bureau",
      "type": "Government"
    },
    {
      "name": "Bless Agro Food Laboratory",
      "type": "Lab"
    },
    {
      "name": "Edible Oil Association",
      "type": "Industry"
    },
    {
      "name": "Ethiopian Conformity Assessment Enterprise",
      "type": "Government"
    },
    {
      "name": "Ethiopian Food and Drug Authority",
      "type": "Government"
    },
    {
      "name": "Food & Beverage Industry R&D Center",
      "type": "Government"
    },
    {
      "name": "Hope-SBH",
      "type": "NGO"
    },
    {
      "name": "Industrial Inputs Development Enterprise",
      "type": "Government"
    },
    {
      "name": "Institute of Ethiopian Standard",
      "type": "Government"
    },
    {
      "name": "Ministry of Trade and Regional Integration",
      "type": "Government"
    },
    {
      "name": "Trading Businesses Corporation",
      "type": "Government"
    },
    {
      "name": "Wheat Millers Association",
      "type": "Industry"
    },
    {
      "name": "Yadam Foundation",
      "type": "NGO"
    }
  ],
  "India": [
    {
      "name": "Akshaya Patra Foundation",
      "type": "NGO"
    },
    {
      "name": "Compass",
      "type": "Private"
    },
    {
      "name": "Confederation of Indian Industry",
      "type": "Industry"
    },
    {
      "name": "D-Mart",
      "type": "Private"
    },
    {
      "name": "Dept of Food & Public Distribution",
      "type": "Government"
    },
    {
      "name": "Envirocare Lab",
      "type": "Lab"
    },
    {
      "name": "FCI",
      "type": "Government"
    },
    {
      "name": "Food Safety & Standards Authority",
      "type": "Government"
    },
    {
      "name": "Fortify Health",
      "type": "Development"
    },
    {
      "name": "Good Business Lab",
      "type": "Lab"
    },
    {
      "name": "Innovation Hub for Rice Fortification",
      "type": "Development"
    },
    {
      "name": "KHPT",
      "type": "Development"
    },
    {
      "name": "NAFED",
      "type": "Government"
    },
    {
      "name": "NIFTEM",
      "type": "Academic"
    },
    {
      "name": "Path",
      "type": "Development"
    },
    {
      "name": "SOPA",
      "type": "Industry"
    },
    {
      "name": "Solvent Extractors' Association",
      "type": "Industry"
    },
    {
      "name": "Touchstone Foundation",
      "type": "NGO"
    }
  ],
  "Indonesia": [
    {
      "name": "APTINDO (Wheat Flour Producers)",
      "type": "Industry"
    },
    {
      "name": "Badan Pangan Nasional",
      "type": "Government"
    },
    {
      "name": "BAPPENAS",
      "type": "Government"
    },
    {
      "name": "BGN / National Nutrition Agency",
      "type": "Government"
    },
    {
      "name": "BPOM (Food & Drug Control)",
      "type": "Government"
    },
    {
      "name": "GIMNI (Vegetable Oil Association)",
      "type": "Industry"
    },
    {
      "name": "Global Health Strategies",
      "type": "Development"
    },
    {
      "name": "KFI (Nutrition Foundation)",
      "type": "NGO"
    },
    {
      "name": "PERPADI (Rice Millers)",
      "type": "Industry"
    },
    {
      "name": "PPBNI (Nutritious Rice Millers)",
      "type": "Industry"
    },
    {
      "name": "The World Bank",
      "type": "Development"
    }
  ],
  "Kenya": [
    {
      "name": "Agricultural Research & Livestock Org",
      "type": "Government"
    },
    {
      "name": "Bureau of Standards (KEBS)",
      "type": "Government"
    },
    {
      "name": "Cereal Millers Association",
      "type": "Industry"
    },
    {
      "name": "JKUAT",
      "type": "Academic"
    },
    {
      "name": "Kenya Association of Manufacturers",
      "type": "Industry"
    },
    {
      "name": "National Food Fortification Alliance",
      "type": "Other"
    },
    {
      "name": "National Public Health Laboratory",
      "type": "Lab"
    },
    {
      "name": "United Grain Millers Association",
      "type": "Industry"
    }
  ],
  "Nigeria": [
    {
      "name": "Aliko Dangote Foundation",
      "type": "Development"
    },
    {
      "name": "FCCPC (Consumer Protection)",
      "type": "Government"
    },
    {
      "name": "Federal Ministry of Agriculture",
      "type": "Government"
    },
    {
      "name": "Federal Ministry of Budget & Planning",
      "type": "Government"
    },
    {
      "name": "Federal Ministry of Health",
      "type": "Government"
    },
    {
      "name": "GSOMA",
      "type": "Industry"
    },
    {
      "name": "Lagos Business School",
      "type": "Academic"
    },
    {
      "name": "NAFDAC",
      "type": "Government"
    },
    {
      "name": "National Fortification Alliance",
      "type": "Government"
    },
    {
      "name": "RIMAN (Rice Millers)",
      "type": "Industry"
    },
    {
      "name": "RIPAN (Rice Processors)",
      "type": "Industry"
    },
    {
      "name": "Standards Organisation of Nigeria",
      "type": "Government"
    }
  ],
  "Pakistan": [
    {
      "name": "BISP (Benazir Income Support)",
      "type": "Government"
    },
    {
      "name": "Dept of Food Science, Univ of Karachi",
      "type": "Academic"
    },
    {
      "name": "GIZ",
      "type": "Development"
    },
    {
      "name": "Innovita Nutrition",
      "type": "Private"
    },
    {
      "name": "Islamabad Food Authority",
      "type": "Government"
    },
    {
      "name": "Ministry of National Health Services",
      "type": "Government"
    },
    {
      "name": "NIFSAT, Univ of Agriculture Faisalabad",
      "type": "Academic"
    },
    {
      "name": "Nuclear Institute for Food & Agriculture",
      "type": "Academic"
    },
    {
      "name": "Flour Mills Association (PFMA)",
      "type": "Industry"
    },
    {
      "name": "Provincial Food Departments",
      "type": "Government"
    },
    {
      "name": "PSQCA",
      "type": "Government"
    },
    {
      "name": "PVMA (Vanaspati Manufacturers)",
      "type": "Industry"
    },
    {
      "name": "Planning Commission Chief Nutrition",
      "type": "Government"
    }
  ],
  "Tanzania": [
    {
      "name": "Bureau of Standards (TBS)",
      "type": "Government"
    },
    {
      "name": "Food and Nutrition Center (TFNC)",
      "type": "Government"
    },
    {
      "name": "Food Fortification Alliance (TFFA)",
      "type": "Industry"
    },
    {
      "name": "Grain Millers Association",
      "type": "NGO"
    },
    {
      "name": "GRFMA (Gujarat Roller Flour Millers)",
      "type": "Industry"
    },
    {
      "name": "Ministry of Health",
      "type": "Government"
    },
    {
      "name": "Ministry of Industry and Trade",
      "type": "Government"
    },
    {
      "name": "Nutrition Sensitive TWG",
      "type": "Government"
    },
    {
      "name": "Sun Business Network",
      "type": "Development"
    },
    {
      "name": "TASUPA (Sunflower Processors)",
      "type": "Industry"
    },
    {
      "name": "WHO",
      "type": "Development"
    },
    {
      "name": "WPPS (Wheat Products Promotion)",
      "type": "Industry"
    }
  ],
  "Global": [
    {
      "name": "African Milling School",
      "type": "Academic"
    },
    {
      "name": "DFQT+",
      "type": "Development"
    },
    {
      "name": "GAIN",
      "type": "Development"
    },
    {
      "name": "ISF Advisors",
      "type": "Consultants"
    },
    {
      "name": "Nutrition International",
      "type": "Development"
    },
    {
      "name": "Particles for Humanity",
      "type": "Academic"
    },
    {
      "name": "PFS",
      "type": "NGO"
    },
    {
      "name": "UNICEF",
      "type": "Development"
    },
    {
      "name": "World Food Programme",
      "type": "Development"
    }
  ]
};

export const ecosystemTotal = Object.values(ecosystemByCountry).reduce(
  (n, list) => n + list.length,
  0,
);

// What each Strategic Fortification Partner brings (shown under the name)
export const strategicPartnerRoles: Record<string, string> = {
  BASF: "Premix and micronutrient supply",
  Bühler: "Milling equipment and training",
  "dsm-firmenich": "Vitamins and nutrition science",
  Hexagon: "Premix manufacturing",
  IFC: "Development finance",
  Mühlenchemie: "Flour treatment and fortification, with SternVitamin",
  Piramal: "Micronutrient premix",
  Sanku: "Small-scale mill dosing technology",
};

// Partner types grouped for display, with their dot colours on the dark band
export const partnerTypeLabels: Record<PartnerType, string> = {
  Government: "Government and regulators",
  Industry: "Industry associations",
  Development: "Development agencies and funders",
  Academic: "Research and laboratories",
  Lab: "Research and laboratories",
  NGO: "Civil society, private and other",
  Private: "Civil society, private and other",
  Consultants: "Civil society, private and other",
  Other: "Civil society, private and other",
};

export const partnerTypeColors: Record<PartnerType, string> = {
  Government: "#F4624B",
  Industry: "#BFE34F",
  Development: "#D723A7",
  Academic: "#FFFFFF",
  Lab: "#FFFFFF",
  NGO: "#C9BFB8",
  Private: "#C9BFB8",
  Consultants: "#C9BFB8",
  Other: "#C9BFB8",
};

// Partners in one country, grouped by type label, largest group first
export function partnerGroups(country: string) {
  const groups = new Map<string, { label: string; color: string; names: string[] }>();
  for (const p of ecosystemByCountry[country] ?? []) {
    const label = partnerTypeLabels[p.type];
    const g = groups.get(label) ?? { label, color: partnerTypeColors[p.type], names: [] };
    g.names.push(p.name);
    groups.set(label, g);
  }
  return [...groups.values()].sort((a, b) => b.names.length - a.names.length);
}
