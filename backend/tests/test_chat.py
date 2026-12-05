
from fastapi.testclient import TestClient
from langchain_core.documents import Document

from app.main import app

client = TestClient(app)


def test_chat_endpoint(monkeypatch):
    async def mock_search_documents(question: str, k: int = 4):
        return [
            Document(
                page_content=(
                    "Jeya has 2.3+ years of experience at TCS. "
                    "He develops Python automation utilities."
                )
            )
        ]

    async def mock_generate_answer(
        question: str,
        context: str,
    ):
        assert "2.3+ years" in context
        return "Jeya has 2.3+ years of experience at TCS."

    monkeypatch.setattr(
        "app.api.routes.chat.search_documents",
        mock_search_documents,
    )

    monkeypatch.setattr(
        "app.api.routes.chat.generate_answer",
        mock_generate_answer,
    )

    response = client.post(
        "/api/v1/chat",
        json={
            "question": "What is Jeya's experience?"
        },
    )

    assert response.status_code == 200

    data = response.json()

    assert (
        data["answer"]
        == "Jeya has 2.3+ years of experience at TCS."
    )
    assert data["model"]


def test_chat_rejects_empty_question():
    response = client.post(
        "/api/v1/chat",
        json={"question": ""},
    )

    assert response.status_code == 422


def test_chat_rejects_missing_question():
    response = client.post(
        "/api/v1/chat",
        json={},
    )

    assert response.status_code == 422
