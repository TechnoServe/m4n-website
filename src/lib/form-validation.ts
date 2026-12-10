import { fieldName, isRequired, type FormField } from "./forms";

// Checks submitted answers against the questions in forms.ts. Runs on the server, so it holds
// even if the browser's own checks are bypassed. Plain functions: no network or database.

export type FormValues = Record<string, string | string[]>;

export type FieldProblem = { name: string; label: string; message: string };

// What a form action returns to the page. `null` before the first submit.
export type FormResult =
  | null
  | { ok: true }
  | { ok: false; message: string; problems: FieldProblem[] };

const MAX_TEXT = 200;
const MAX_LONG_TEXT = 2000;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^\+?[\d\s().-]{6,30}$/;

export function isEmail(value: string) {
  return value.length <= MAX_TEXT && EMAIL.test(value);
}

function checkOne(field: FormField, value: string): string | null {
  const max = field.kind === "textarea" ? MAX_LONG_TEXT : MAX_TEXT;
  if (value.length > max) return `Keep this under ${max} characters`;
  if (field.kind === "email" && !isEmail(value)) return "Enter a valid email address";
  if (field.kind === "tel" && !PHONE.test(value)) return "Enter a valid phone number";
  if ((field.kind === "select" || field.kind === "radio") && !field.options?.includes(value)) {
    return "Choose one of the options";
  }
  return null;
}

// Reads the answers for `fields` from the form and lists any problems.
export function readAnswers(fields: FormField[], data: FormData, prefix: string) {
  const values: FormValues = {};
  const problems: FieldProblem[] = [];

  for (const field of fields) {
    const name = fieldName(prefix, field);
    const problem = (message: string) => problems.push({ name, label: field.label, message });

    if (field.kind === "checks") {
      const picked = data.getAll(name).map(String);
      if (picked.some((v) => !field.options?.includes(v))) problem("Choose from the options listed");
      else if (isRequired(field) && picked.length === 0) problem("Choose at least one");
      values[field.id] = picked;
      continue;
    }

    const value = String(data.get(name) ?? "").trim();
    if (!value) {
      if (isRequired(field)) problem("Please answer this question");
      values[field.id] = "";
      continue;
    }
    const message = checkOne(field, value);
    if (message) problem(message);
    values[field.id] = value;
  }

  return { values, problems };
}

export function problemsResult(problems: FieldProblem[]): FormResult {
  return {
    ok: false,
    message:
      problems.length === 1
        ? "One answer needs checking before we can send this."
        : `${problems.length} answers need checking before we can send this.`,
    problems,
  };
}
