# Source notes — December 25, 2026

Derived analysis of the authenticated free [IdeaBrowser Idea of the Day](https://www.ideabrowser.com/hub/ideas/today). This is a summary, not a reproduction of the report.

## Brief

- **Title:** Take-Home Assessment Builder That Turns Job Descriptions Into AI-Era Work Samples
- **IB Index:** 7.3; SaaS; estimated ceiling $1.5M–$3M ARR.
- **Reality:** Moderate difficulty, $3K–$10K capital, first revenue in 30–60 days. Demand profile scores in the report: distribution 9/10, build 3/10, hiring domain 8/10, sales 7/10, capital 2/10.
- **Buyer:** founders, hiring managers, and functional leads at roughly 10–500-person teams still using take-homes for engineering, marketing, operations, analyst, and product roles.
- **Painful status quo:** managers grade polished but indistinguishable submissions, then improvise a live debrief to discover whether the candidate owns the work. They duct-tape prompts, Google Docs, generic rubrics, and subjective follow-ups.
- **Wedge:** one role-specific task, AI policy, judgment rubric, and 15-minute walkthrough script. Price hypothesis: $49 once, avoiding a full assessment platform.
- **Why now:** the report cites Fabric flagging 38.5% of 19,368 interviews for AI-assisted cheating, CodeSignal data showing technical cheating increasing from 16% to 35%, and a reported 77% of affected employers reviewing or redesigning assessments.

## Market and evidence

The market is split between free prompt generators and broad platforms. Mapped competitors include Testlify ($139/month Standard in the report), TestGorilla ($215/month Core), Fabric ($199–$499/month), Karat ($200–$450/interview estimate), CodeSubmit ($299/month), CoderPad ($80/month Starter), iScalePro Assignments, and free Metamindz Turing. The gap is not generation alone; it is assessment-design taste, explicit AI rules, a walkthrough that tests ownership, and lightweight per-role pricing.

Demand receipts in the report include practitioner discussions asking how to grade AI-generated take-homes and recommending transparent rubrics plus explicit AI policy. Relevant source domains named by the report: SHRM/Fabric, Computerworld, Karat, ISE via HR Review/Recruitable HR, CodeSignal via Refolk, Greenhouse via Hire Hub, and Reddit communities including r/ExperiencedDevs and r/cscareerquestions. These are directional signals, not independent verification of buyer willingness.

## Offer ladder and economics

1. Free gated library: six role walkthrough rubrics.
2. $49 one-off single-role generator.
3. $49/month solo recruiter continuity plan.
4. $199/month team plan: ten roles, shared rubric library, and eventually a rubric-anchored submission inbox.

Report assumptions: five Reddit threads worked weekly, 150 weekly rubric-link clicks, 20% email capture, 3,500 list members by month 12, 1.5% one-off conversion, 28 solo subscriptions, and 15 team accounts. It estimates roughly $42K–$59K booked year one, with $50K as the napkin midpoint. None of those funnel inputs are observed product data.

## GTM, risks, and build implication

- Direct search demand is weak (the report says zero volume for exact product queries and about 90 US searches/month for “take home assignment”), so distribution must be founder-led in hiring communities and newsletters.
- Biggest market risk: a platform incumbent launches a $29 per-role SKU within a 12–18 month wedge window.
- Bigger premise risk: in-person interviewing grows and take-home usage shrinks.
- Willingness to pay is explicitly unproven; a ChatGPT prompt and free generator may be good enough.
- Fairness, candidate burden, job relevance, and accidental proxy discrimination matter more than generative fluency.

Therefore the prototype implements the narrow workflow only: deterministic role input → task/rubric/walkthrough → candidate preview → weighted score. It avoids candidate recording, automated hiring recommendations, ATS integration, and paid APIs. The next proof is three paid concierge role packs and observation of five managers grading without assistance.
