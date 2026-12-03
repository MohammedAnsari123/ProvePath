import asyncio
import httpx
from app.core.config import settings
from app.main import app


def test_explanations_requires_internal_key() -> None:
    async def run() -> httpx.Response:
        transport = httpx.ASGITransport(app=app)
        async with httpx.AsyncClient(transport=transport, base_url="http://testserver") as client:
            return await client.post(
                "/api/v1/explanations",
                json={
                    "questionPrompt": "What is typeof null?",
                    "questionType": "mcq",
                    "studentAnswer": "null",
                    "expectedSummary": "object",
                    "isCorrect": False,
                    "topicName": "Data Types",
                },
            )

    response = asyncio.run(run())
    assert response.status_code == 401


def test_explanations_endpoint_success() -> None:
    async def run() -> httpx.Response:
        transport = httpx.ASGITransport(app=app)
        async with httpx.AsyncClient(transport=transport, base_url="http://testserver") as client:
            return await client.post(
                "/api/v1/explanations",
                headers={"X-Internal-Service-Key": settings.ai_service_internal_key},
                json={
                    "questionPrompt": "What is typeof null?",
                    "questionType": "mcq",
                    "studentAnswer": "null",
                    "expectedSummary": "object",
                    "isCorrect": False,
                    "topicName": "Data Types",
                },
            )

    response = asyncio.run(run())
    assert response.status_code == 200
    data = response.json()
    assert "explanation" in data and len(data["explanation"]) > 0
    assert "keyTakeaway" in data
    assert data["recommendedFocus"] == "Data Types"


def test_recommendations_and_roadmap_endpoints() -> None:
    async def run() -> tuple[httpx.Response, httpx.Response]:
        transport = httpx.ASGITransport(app=app)
        async with httpx.AsyncClient(transport=transport, base_url="http://testserver") as client:
            headers = {"X-Internal-Service-Key": settings.ai_service_internal_key}
            payload = {
                "userId": "user-123",
                "weakTopics": [
                    {"name": "Closures", "score": 30},
                    {"name": "Promises", "score": 50},
                ],
                "attemptSummary": "Scored 40% overall",
            }
            rec = await client.post("/api/v1/recommendations", headers=headers, json=payload)
            roadmap = await client.post("/api/v1/learning-roadmap", headers=headers, json=payload)
            return rec, roadmap

    rec_res, roadmap_res = asyncio.run(run())
    assert rec_res.status_code == 200
    rec_data = rec_res.json()
    assert len(rec_data["recommendations"]) == 2
    assert rec_data["recommendations"][0]["topic"] == "Closures"
    assert rec_data["recommendations"][0]["priority"] == 1

    assert roadmap_res.status_code == 200
    assert len(roadmap_res.json()["recommendations"]) == 2
