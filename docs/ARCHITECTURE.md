# Architecture

```text
GitHub Pages browser
  ├─ AssessmentInput → validate → deterministic generator → Assessment
  └─ rubric sliders → weighted score → named signal

Runnable source (not publicly hosted)
  FastAPI /assessments + /scores
     └─ Pydantic validation → same domain rules → JSON response
```

The static frontend is intentionally independent of the Python runtime so Pages remains functional. `data/demo.json` is the shared public fixture. Both implementations enforce 20-word JD minimum, 30–240-minute timebox, explicit AI policy, five rubric dimensions totaling 100%, and 1–5 scores.

## Failure paths and observability

Empty/thin input produces a named inline validation error; valid generation produces a status message. Missing/extra score dimensions and out-of-range values return HTTP 422. There is no persistence, authentication, network generation, or candidate data. Production evolution needs request IDs, schema/prompt version, generation latency/error counters, redacted audit events, retention controls, and a runbook for provider timeout, invalid structured output, duplicate submit, and model regression.

## Security posture

Static demo minimizes attack surface. Future JDs are confidential data: encrypt in transit/at rest, minimize retention, isolate tenants, disallow training, redact secrets, rate-limit generation, and log administrative access. Node is pinned to 26.15.1; Next 16.5.3 is above the December 2026 official patched floor 16.5.2; lockfile audits and certifi 2026.11.20 are required. Docker refreshes the system CA store in every external base stage.
