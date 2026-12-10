// Shared page content. Replace text here; components read from this file.

import { joinGroups } from "./forms";

export const joinQuestionCount = joinGroups.reduce((n, g) => n + g.fields.length, 0);

export const joinSteps = [
  {
    n: 1,
    time: "about 5 minutes",
    title: "Apply online",
    text: `${joinQuestionCount} questions about your mill: contact details, location, size and the foods you make.`,
  },
  {
    n: 2,
    time: "within 5 working days",
    title: "We confirm your mill",
    text: "TechnoServe checks that the mill is real. Your country team calls to talk through your needs.",
  },
  {
    n: 3,
    time: "about 15 minutes",
    title: "Complete your profile",
    text: "A second questionnaire with more detail. Then your account opens and support starts.",
  },
];

// Join page: side panel beside the application form.
export const joinNext = [
  {
    title: "We check your details",
    text: "Your country team confirms the mill is registered and produces an eligible food.",
  },
  {
    title: "A call within 5 working days",
    text: "You learn which level you qualify for and what the first visit covers.",
  },
  { title: "Your profile opens", text: "Courses, test results and visits in one dashboard." },
];

export const whoCanJoin =
  "Any registered mill in Bangladesh, Ethiopia, India, Indonesia, Kenya, Nigeria, Pakistan or Tanzania that produces wheat flour, maize flour, edible oil, rice or rice kernels. You do not need to fortify yet.";

// Sign in page: what each role sees after signing in.
export const dashboardRoles = [
  { role: "Miller", text: "Your test results, membership level, visits and documents." },
  { role: "Country team", text: "Mill pipeline, visit planning and test tracking for your country." },
  {
    role: "Strategic Fortification Partner",
    text: "Requests from mills and the products you have on offer.",
  },
  { role: "Funder", text: "Results, reach figures and reports by country and food." },
  { role: "TechnoServe staff", text: "Programme administration and coalition-wide reporting." },
];

// Partner with us page.
export const partnerWhy = [
  {
    title: "Market access",
    text: "900+ member mills in 8 countries, each known to a country team by equipment, volumes and current premix supplier. You meet qualified buyers, not cold leads.",
  },
  {
    title: "Demand that grows",
    text: "Every mill that moves up a membership level needs more premix, dosing equipment, laboratory testing and finance. Fortification Indexes and public recognition pull the whole sector in that direction.",
  },
  {
    title: "Credibility",
    text: "Your name alongside BASF, Bühler, dsm-firmenich and IFC, with TechnoServe and the Gates Foundation, is a signal to governments and buyers.",
  },
  {
    title: "Shared data",
    text: "Aggregated results on compliance and reach by country and food, useful for planning supply and for your own reporting.",
  },
  {
    title: "A seat at the table",
    text: "Partners join the collective calls, help set country priorities and are present at national events and the CEO Forum.",
  },
];

export const partnerCommitments = [
  "Technical expertise for member mills: diagnostics, training or product support in at least one country",
  "In-kind or financial support agreed annually with the coalition",
  "Participation in the Strategic Fortification Partner collective calls",
  "Fair commercial terms for member mills, including small and medium-sized ones",
];

// Page shown for an address that does not exist (src/app/not-found.tsx).
export const notFoundText = {
  kicker: "Page not found",
  title: "This page does not exist",
  text: "The address may be mistyped, or the page may have moved when the Millers for Nutrition website was rebuilt.",
};
