# RoleSignal

Interactive prototype for turning a job description into an AI-era work sample: scoped scenario, explicit AI-use policy, weighted judgment rubric, walkthrough script, and scoring signal.

## What works

- Edit the fictional company, role, job description, timebox, and AI policy; generate a deterministic role pack with validation and visible error/success states.
- Toggle between hiring-manager and candidate views.
- Adjust five weighted rubric scores and see the signal recalculate.
- Run the same generation and scoring rules through the tested FastAPI service.
- Export the frontend under a GitHub Pages repository base path.

All companies, tasks, candidates, scores, and product claims in the UI are fictional or explicitly sourced hypotheses. No external model is called. The public Pages deployment is frontend-only; Python is runnable/tested source and **not publicly deployed**.

## Run and verify

Requires Node `26.15.1` and Python `3.13`.

```bash
npm ci
npm run dev
npm run typecheck
npm run test:e2e
npm run build
npm audit --audit-level=high

uv sync --frozen --directory api
uv run --directory api pytest
uv run --directory api uvicorn main:app --reload
```

Source research: [IdeaBrowser Idea of the Day](https://www.ideabrowser.com/hub/ideas/today), December 25, 2026. See `research/notes.md` and `docs/` for derived analysis, product plan, architecture, review, scoring, and phased prompts.
