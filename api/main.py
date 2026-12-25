from typing import Literal

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field, field_validator

app = FastAPI(title="RoleSignal assessment engine", version="0.1.0")


class AssessmentRequest(BaseModel):
    company: str = Field(min_length=2, max_length=100)
    role: str = Field(min_length=3, max_length=120)
    job_description: str = Field(min_length=80, max_length=12000)
    timebox_minutes: int = Field(ge=30, le=240)
    ai_policy: Literal["allowed_disclosed", "allowed_unrestricted", "not_allowed"]

    @field_validator("job_description")
    @classmethod
    def require_meaningful_description(cls, value: str) -> str:
        if len(value.split()) < 20:
            raise ValueError("job description must contain at least 20 words")
        return value


class ScoreRequest(BaseModel):
    scores: dict[str, int]


RUBRIC = [
    {"id": "framing", "label": "Problem framing", "weight": 25},
    {"id": "tradeoffs", "label": "Trade-off quality", "weight": 30},
    {"id": "craft", "label": "Role craft", "weight": 20},
    {"id": "verification", "label": "Verification plan", "weight": 15},
    {"id": "walkthrough", "label": "Walkthrough ownership", "weight": 10},
]


@app.get("/health")
def health():
    return {"status": "ok", "engine": "deterministic-demo", "rubric_dimensions": len(RUBRIC)}


@app.post("/assessments")
def build_assessment(request: AssessmentRequest):
    role = request.role.strip()
    return {
        "title": f"{role}: judgment under imperfect information",
        "scenario": f"You joined {request.company.strip()} for one week. Activation fell 11%, support reports confusing onboarding, and the team can ship only one change before Friday.",
        "timebox_minutes": request.timebox_minutes,
        "ai_policy": request.ai_policy,
        "deliverables": [
            "One-page decision memo",
            "Role-appropriate artifact",
            "Risk register and first measurement",
            "Live walkthrough and self-critique",
        ],
        "rubric": RUBRIC,
        "simulated": True,
    }


@app.post("/scores")
def score(request: ScoreRequest):
    required = {item["id"] for item in RUBRIC}
    missing = required - request.scores.keys()
    extra = request.scores.keys() - required
    if missing or extra:
        raise HTTPException(422, detail={"missing": sorted(missing), "unexpected": sorted(extra)})
    if any(value < 1 or value > 5 for value in request.scores.values()):
        raise HTTPException(422, detail="scores must be integers from 1 to 5")
    total = round(sum(request.scores[item["id"]] / 5 * item["weight"] for item in RUBRIC))
    signal = "Strong evidence" if total >= 80 else "Continue evaluation" if total >= 65 else "Insufficient evidence"
    return {"total": total, "signal": signal}
