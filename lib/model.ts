import fixture from "../data/demo.json";

export type AiPolicy = "allowed_disclosed" | "allowed_unrestricted" | "not_allowed";
export type AssessmentInput = {company: string; role: string; jobDescription: string; timeboxMinutes: number; aiPolicy: AiPolicy};
export type RubricItem = {id: string; label: string; weight: number; evidence: string};
export type Assessment = {title: string; scenario: string; deliverables: string[]; rubric: RubricItem[]; walkthrough: string[]; aiPolicyText: string; candidateNote: string};

export const demoInput = fixture as AssessmentInput;
const policies: Record<AiPolicy, string> = {
  allowed_disclosed: "AI tools are allowed. List the tools used, where they helped, and one output you rejected or changed.",
  allowed_unrestricted: "AI tools are allowed without restriction. You remain accountable for every decision and must defend the final work.",
  not_allowed: "Do not use generative AI for this exercise. You may use standard documentation and disclose any autocomplete tools."
};

export function validateInput(input: AssessmentInput) {
  if (input.company.trim().length < 2) throw new Error("Add a company name with at least 2 characters.");
  if (input.role.trim().length < 3) throw new Error("Add a specific role title with at least 3 characters.");
  if (input.jobDescription.trim().split(/\s+/).length < 20) throw new Error("Paste at least 20 words so the task can reflect the actual job.");
  if (input.timeboxMinutes < 30 || input.timeboxMinutes > 240) throw new Error("Choose a timebox between 30 and 240 minutes.");
}

export function generateAssessment(input: AssessmentInput): Assessment {
  validateInput(input);
  const role = input.role.trim();
  const company = input.company.trim();
  return {
    title: `${role}: judgment under imperfect information`,
    scenario: `You joined ${company} for one week. Activation fell 11%, support reports confusing onboarding, and the team can ship only one change before Friday. Review the evidence packet, choose a response, and make your reasoning inspectable.`,
    deliverables: [
      "A one-page decision memo naming the problem, chosen intervention, and what you will not do",
      "A lightweight artifact appropriate to the role (prototype, analysis, campaign brief, or operating plan)",
      "A risk register with the first measurement you would instrument after launch",
      `A ${Math.min(15, Math.max(8, Math.round(input.timeboxMinutes / 10)))}-minute live walkthrough and critique of your own work`
    ],
    rubric: [
      {id: "framing", label: "Problem framing", weight: 25, evidence: "Separates symptoms from the decision and states assumptions."},
      {id: "tradeoffs", label: "Trade-off quality", weight: 30, evidence: "Explains alternatives, constraints, and why the chosen path wins."},
      {id: "craft", label: "Role craft", weight: 20, evidence: `Uses the core tools and judgment expected from a ${role}.`},
      {id: "verification", label: "Verification plan", weight: 15, evidence: "Defines a measurable result and a safe rollback signal."},
      {id: "walkthrough", label: "Walkthrough ownership", weight: 10, evidence: "Can explain, challenge, and revise the submitted work live."}
    ],
    walkthrough: [
      "Which assumption would most change your decision if it were wrong?",
      "Show one tempting alternative you rejected and explain why.",
      "What did AI produce that you changed or refused to use?",
      "If you had 30 fewer minutes, what would you cut first?"
    ],
    aiPolicyText: policies[input.aiPolicy],
    candidateNote: `This is a fictional demo task. Keep the exercise within ${input.timeboxMinutes} minutes; quality of judgment matters more than polish.`
  };
}

export function scoreAssessment(assessment: Assessment, scores: Record<string, number>) {
  const missing = assessment.rubric.find(item => scores[item.id] === undefined);
  if (missing) throw new Error(`Score ${missing.label} before calculating a signal.`);
  const total = Math.round(assessment.rubric.reduce((sum, item) => {
    const value = scores[item.id];
    if (!Number.isFinite(value) || value < 1 || value > 5) throw new Error("Rubric scores must be between 1 and 5.");
    return sum + (value / 5) * item.weight;
  }, 0));
  return {total, signal: total >= 80 ? "Strong evidence" : total >= 65 ? "Continue evaluation" : "Insufficient evidence"};
}
