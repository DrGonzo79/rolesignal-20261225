# Product plan

## ICP and JTBD

Primary ICP: a functional hiring lead at a 30–150-person B2B company running a few take-homes yearly without assessment-design staff. JTBD: “When AI makes submissions look equally polished, help me create and grade a bounded work sample that reveals judgment without overburdening candidates.”

## MVP

Input a job description, role, timebox, and AI policy. Output a job-relevant scenario, deliverables, weighted evidence rubric, and walkthrough prompts. Preview the candidate instructions and rehearse scoring. Shared explicit fixtures keep the Next.js and FastAPI demos aligned. Generation is deterministic and labelled simulated.

## Data model

- `AssessmentInput`: company, role, JD, timebox, AI policy.
- `Assessment`: scenario, deliverables, rubric dimensions, walkthrough, candidate note.
- `RubricScore`: dimension, 1–5 score, weight; calculated 0–100 signal.
- Future only after validation: organization, role pack version, reviewer, candidate submission, score audit event.

## AI/model strategy

The demo uses deterministic templates so quality is inspectable and no sensitive hiring data leaves the browser. A paid alpha can use a provider-agnostic structured-output adapter with redaction, schema validation, prompt/version logging, and mandatory human approval. Models draft; humans own job relevance and decisions. Never infer protected traits or recommend a hire automatically.

## Economics and validation

Start with $49 per role and human QA. At 60 minutes founder time, gross margin is poor but the transaction validates demand. Reduce fulfillment below 20 minutes before testing the $49/month solo and $199/month team plans. Measure: offer-to-paid conversion, time-to-send, manager edits, candidate completion, inter-rater agreement, and repeat purchase within 90 days.

## Moat

Generation is not a moat. A defensible asset could be a versioned library of job-relevant scenarios, calibrated rubric evidence, and outcome feedback segmented by role—subject to consent, retention limits, and fairness review. Distribution trust among hiring practitioners is more defensible than prompts.

## Risks

Free generators commoditize output; incumbents add per-role pricing; take-homes lose share; biased or irrelevant tasks harm candidates; customer JDs contain confidential data; managers over-trust a numeric score. Mitigations: concierge validation, live-work-sample expansion path, explicit data handling, visible rubric weights, human decision disclaimers, and no candidate ranking.

## 30/60/90

- **30 days:** sell/deliver three concierge packs, observe five manager sessions, refine six role templates.
- **60 days:** self-serve paid pack with versioning/export; measure time-to-send and repeat use. Add structured model adapter only if deterministic quality blocks conversion.
- **90 days:** team calibration pilot with score comparison and audit log. Decide whether to expand into live work samples or stop based on payment, repeats, and fairness evidence.
