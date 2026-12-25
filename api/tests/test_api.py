from fastapi.testclient import TestClient
from main import app

client = TestClient(app)
valid = {
    "company": "Northstar Labs",
    "role": "Senior Product Engineer",
    "job_description": "We need a product engineer who can own onboarding experiments, debug TypeScript and Python services, partner with design and support, explain tradeoffs clearly, improve activation, protect reliability, and define useful measurements for every launch.",
    "timebox_minutes": 90,
    "ai_policy": "allowed_disclosed",
}


def test_health_and_generate_assessment():
    assert client.get("/health").json()["rubric_dimensions"] == 5
    response = client.post("/assessments", json=valid)
    assert response.status_code == 200
    assert response.json()["title"].startswith("Senior Product Engineer")
    assert response.json()["simulated"] is True


def test_rejects_short_description_and_bad_timebox():
    short = {**valid, "job_description": "Too short to support a specific role task."}
    assert client.post("/assessments", json=short).status_code == 422
    too_long = {**valid, "timebox_minutes": 500}
    assert client.post("/assessments", json=too_long).status_code == 422


def test_scores_weighted_rubric_and_rejects_invalid_payloads():
    strong = {"scores": {"framing": 4, "tradeoffs": 5, "craft": 4, "verification": 4, "walkthrough": 4}}
    response = client.post("/scores", json=strong)
    assert response.status_code == 200
    assert response.json() == {"total": 86, "signal": "Strong evidence"}
    assert client.post("/scores", json={"scores": {"framing": 3}}).status_code == 422
    invalid = {"scores": {"framing": 6, "tradeoffs": 3, "craft": 3, "verification": 3, "walkthrough": 3}}
    assert client.post("/scores", json=invalid).status_code == 422
