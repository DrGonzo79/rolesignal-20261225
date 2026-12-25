# CEO review

**Mode:** Scope reduction. The plan touches a high-stakes domain, so the prototype must prove the workflow without implying that content generation or a score is a hiring decision.

## Nuclear challenge and alternatives

The actual outcome is calibrated judgment, not “AI-proof” text. Doing nothing costs manager time but remains viable, so the product must outperform a document template. Alternatives: (A) concierge pack, S/low risk; (B) self-serve builder, M/medium risk; (C) ATS/video platform, XL/high risk. Choose A for validation and build B only as the interaction prototype. Reject C.

`current workaround → paid human-reviewed pack → 12-month ideal: trusted live-work-sample calibration library`

## 11-section review

1. **Architecture:** keep the static workflow pure and separable from an optional API. Do not create split-brain rules; contract-test schemas before deployment.
2. **Error/rescue map:** name thin JD, invalid timebox, invalid policy, missing score, out-of-range score, provider timeout, invalid model JSON, and stale role-pack version. Every one needs an inline or API 422/503 response; no silent fallback in a paid flow.
3. **Security/threat model:** JDs may contain confidential plans; candidate artifacts are personal data. MVP stores neither. Future work requires tenant authorization, encryption, provider no-training terms, retention/deletion, and prompt-injection isolation.
4. **Data/interaction edges:** cover nil, empty, huge, Unicode, double generate, navigation during generation, stale score after regeneration, and mobile range control. Prototype resets scores on regeneration and remains synchronous.
5. **Code quality:** one domain module, explicit types, named validation, no premature database or abstraction layer.
6. **Tests:** browser tests cover valid generation, validation, view toggle, score change, and mobile overflow; Python tests cover happy path, boundaries, missing dimensions, and invalid values. Future adapter needs contract and timeout tests.
7. **Observability:** prototype has visible statuses. Paid alpha needs generation success/latency, validation failures, pack edits, export success, reviewer disagreement, and a provider-degradation runbook.
8. **Database/state:** none now. Future versioned packs need immutable rubric versions, organization boundaries, deletion state, and audit events; never overwrite a rubric already used.
9. **API contract:** `/assessments` and `/scores` are version-zero demos with Pydantic validation. Add versioning, auth, idempotency, and rate limits before hosting.
10. **Performance:** deterministic generation is constant-time. At 10x/100x, model cost, concurrent provider calls, document export, and audit volume dominate; queue and cache only after observed use.
11. **Design/UX:** hierarchy is role input → candidate artifact → scoring signal. Make simulation and fictional claims explicit, preserve keyboard focus, surface errors, avoid horizontal overflow, and never visually equate score with a hiring recommendation.

## Decisions

- **Accepted:** role builder, AI policy, rubric/walkthrough, candidate preview, scoring rehearsal, FastAPI domain operations, explicit demo state.
- **Deferred:** model calls, accounts, exports, saved packs, calibration analytics.
- **Not in scope:** ATS integration, video/transcript processing, cheating detection, automated ranking, paid hosting.
- **Strongest challenges:** unproven willingness to pay, content commoditization, and legal/fairness risk.
- **Recommended path:** ask for money for three human-reviewed packs; continue only if managers send them and return for another role.
