"use server";

import { deliver, type Submission } from "@/lib/delivery";
import { isEmail, problemsResult, readAnswers, type FormResult } from "@/lib/form-validation";
import { joinGroups, partnerFields, spamTrapName, type FormField } from "@/lib/forms";

// Server actions behind the public forms. Each checks the answers, then hands them to deliver().

const joinFields: FormField[] = joinGroups.flatMap((g) => g.fields);

const sendFailed: FormResult = {
  ok: false,
  message: "Sorry, something went wrong and this was not sent. Please try again in a few minutes.",
  problems: [],
};

async function send(submission: Submission): Promise<FormResult> {
  const result = await deliver(submission);
  return result.ok ? { ok: true } : sendFailed;
}

// Spam bots fill in the hidden field. Answer as if it worked, but send nothing.
function isSpam(data: FormData) {
  return String(data.get(spamTrapName) ?? "") !== "";
}

export async function submitJoin(_previous: FormResult, data: FormData): Promise<FormResult> {
  if (isSpam(data)) return { ok: true };
  const { values, problems } = readAnswers(joinFields, data, "j");
  if (problems.length) return problemsResult(problems);
  return send({ kind: "join", answers: values, receivedAt: new Date().toISOString() });
}

export async function submitPartner(_previous: FormResult, data: FormData): Promise<FormResult> {
  if (isSpam(data)) return { ok: true };
  const { values, problems } = readAnswers(partnerFields, data, "p");
  if (problems.length) return problemsResult(problems);
  return send({ kind: "partner", answers: values, receivedAt: new Date().toISOString() });
}

export async function subscribeNewsletter(_previous: FormResult, data: FormData): Promise<FormResult> {
  if (isSpam(data)) return { ok: true };
  const email = String(data.get("email") ?? "").trim();
  if (!isEmail(email)) {
    return problemsResult([{ name: "nl-email", label: "Email address", message: "Enter a valid email address" }]);
  }
  return send({ kind: "newsletter", email, receivedAt: new Date().toISOString() });
}
