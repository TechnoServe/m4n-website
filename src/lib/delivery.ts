import type { FormValues } from "./form-validation";

// The one place where checked form submissions leave the website.
// Not connected yet: the workplan item "Connect public forms and content services" decides where
// each kind goes (inbox, database, newsletter service) and adds acknowledgement emails.
// Until then submissions are checked and then dropped, and the page shows its "sent" view.

export type Submission =
  | { kind: "join"; answers: FormValues; receivedAt: string } // Join M4N application
  | { kind: "partner"; answers: FormValues; receivedAt: string } // Partner with us enquiry
  | { kind: "newsletter"; email: string; receivedAt: string }; // newsletter sign-up

export type DeliveryResult = { ok: true } | { ok: false };

export async function deliver(submission: Submission): Promise<DeliveryResult> {
  // On a developer's own computer (`npm run dev`) only, print the submission in the terminal so
  // the forms can be tested before they are connected. Never on Vercel or any built site: the
  // answers contain personal details and must not end up in hosting logs.
  if (process.env.NODE_ENV === "development") {
    console.log(`\n[form test] ${submission.kind} submission (sent nowhere):`);
    console.log(JSON.stringify(submission, null, 2));
  }
  return { ok: true };
}
