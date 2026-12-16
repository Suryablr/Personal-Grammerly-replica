import pytest
from httpx import ASGITransport, AsyncClient

from app.main import app


class FakeEngine:
    async def check(self, text: str, language: str):
        return []


@pytest.mark.asyncio
async def test_health():
    app.state.grammar_engine = FakeEngine()
    async with AsyncClient(transport=ASGITransport(app=app), base_url="http://test") as client:
        response = await client.get("/api/v1/health")
    assert response.status_code == 200
    assert response.json()["status"] == "ok"


@pytest.mark.asyncio
async def test_blank_text_rejected():
    app.state.grammar_engine = FakeEngine()
    async with AsyncClient(transport=ASGITransport(app=app), base_url="http://test") as client:
        response = await client.post("/api/v1/grammar/check", json={"text": "   "})
    assert response.status_code == 422


@pytest.mark.asyncio
async def test_grammar_response_shape():
    app.state.grammar_engine = FakeEngine()
    async with AsyncClient(transport=ASGITransport(app=app), base_url="http://test") as client:
        response = await client.post(
            "/api/v1/grammar/check",
            json={"text": "A valid sample sentence.", "language": "en-GB"},
        )
    assert response.status_code == 200
    assert response.json()["match_count"] == 0
    assert response.json()["issues"] == []
