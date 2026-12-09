// Form questions for Join and Partner with us (layout only; sending comes with the workplan item "Connect public forms and content services").
// The join questions are the design's 12; the team keeps all current application questions,
// so add the rest here when they are confirmed.

export type FieldKind = "text" | "email" | "tel" | "select" | "checks" | "radio" | "textarea";

export type FormField = {
  id: string;
  label: string;
  kind: FieldKind;
  autoComplete?: string;
  options?: string[];
  wide?: boolean; // spans the full row
  required?: boolean; // default: required, except checkboxes and free text
};

export type FieldGroup = { title: string; fields: FormField[] };

// Required unless the field says otherwise: checkboxes and free text are optional by default.
export function isRequired(field: FormField) {
  return field.required ?? !(field.kind === "checks" || field.kind === "textarea");
}

// Name of a field in the submitted form, e.g. "j-email" (prefix "j" for Join, "p" for Partner).
export function fieldName(prefix: string, field: FormField) {
  return `${prefix}-${field.id}`;
}

// Hidden field that people never see; spam bots fill it in. Submissions with it filled are dropped.
export const spamTrapName = "hp-website";

export const programmeCountries = [
  "Bangladesh",
  "Ethiopia",
  "India",
  "Indonesia",
  "Kenya",
  "Nigeria",
  "Pakistan",
  "Tanzania",
];

export const joinGroups: FieldGroup[] = [
  {
    title: "Your mill",
    fields: [
      { id: "company", label: "Name of your company", kind: "text", autoComplete: "organization", wide: true },
      {
        id: "country",
        label: "Where is your mill located?",
        kind: "select",
        options: [...programmeCountries, "Other"],
      },
      { id: "city", label: "City or town", kind: "text", autoComplete: "address-level2" },
    ],
  },
  {
    title: "Your production",
    fields: [
      {
        id: "foods",
        label: "Which foods do you produce?",
        kind: "checks",
        options: ["Wheat flour", "Maize flour", "Edible oil", "Rice", "Fortified rice kernels (FRK)", "Sugar"],
        wide: true,
      },
      {
        id: "volume",
        label: "Annual production",
        kind: "select",
        options: ["Under 5,000 tonnes", "5,000 to 20,000 tonnes", "20,000 to 100,000 tonnes", "Over 100,000 tonnes"],
      },
      {
        id: "staff",
        label: "Number of employees",
        kind: "select",
        options: ["Under 20", "20 to 100", "100 to 500", "Over 500"],
      },
      { id: "fortify", label: "Do you fortify today?", kind: "radio", options: ["Yes", "Partly", "Not yet"], wide: true },
    ],
  },
  {
    title: "About you",
    fields: [
      { id: "first", label: "First name", kind: "text", autoComplete: "given-name" },
      { id: "last", label: "Last name", kind: "text", autoComplete: "family-name" },
      { id: "email", label: "Work email", kind: "email", autoComplete: "email" },
      { id: "phone", label: "Phone or WhatsApp number", kind: "tel", autoComplete: "tel" },
      {
        id: "source",
        label: "How did you hear about M4N?",
        kind: "select",
        options: ["Another miller", "Industry association", "Government or regulator", "Event or workshop", "Online", "Other"],
        wide: true,
      },
    ],
  },
];

export const partnerFields: FormField[] = [
  { id: "org", label: "Organisation", kind: "text", autoComplete: "organization", wide: true },
  {
    id: "type",
    label: "Type of organisation",
    kind: "select",
    options: [
      "Premix or ingredient supplier",
      "Equipment manufacturer",
      "Laboratory or testing",
      "Finance or investor",
      "Government or regulator",
      "Foundation or donor",
      "Research or academia",
      "Other",
    ],
  },
  {
    id: "countries",
    label: "Countries where you work",
    kind: "select",
    options: ["All 8 countries", "Africa only", "Asia only", "One country", ...programmeCountries],
  },
  {
    id: "bring",
    label: "What you can bring",
    kind: "checks",
    options: ["Technical expertise", "Products or equipment", "Testing", "Finance", "Funding", "Data or research"],
    wide: true,
  },
  { id: "name", label: "Your name", kind: "text", autoComplete: "name" },
  { id: "role", label: "Your role", kind: "text", autoComplete: "organization-title" },
  { id: "email", label: "Work email", kind: "email", autoComplete: "email" },
  { id: "phone", label: "Phone", kind: "tel", autoComplete: "tel" },
  { id: "message", label: "Anything else", kind: "textarea", wide: true },
];
