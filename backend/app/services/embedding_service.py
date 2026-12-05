from langchain_core.documents import Document
from langchain_core.embeddings import Embeddings
from langchain_google_genai import GoogleGenerativeAIEmbeddings

from app.core.config import get_settings


EMBEDDING_MODEL = "gemini-embedding-001"


def get_embedding_model(task_type: str):
    settings = get_settings()

    if not settings.gemini_api_key:
        raise ValueError("GEMINI_API_KEY is not configured.")

    return GoogleGenerativeAIEmbeddings(
        model=EMBEDDING_MODEL,
        google_api_key=settings.gemini_api_key,
        task_type=task_type,
    )


class GeminiRetrievalEmbeddings(Embeddings):
    """Use separate Gemini task types for documents and queries."""

    def __init__(self):
        self.document_model = get_embedding_model("RETRIEVAL_DOCUMENT")
        self.query_model = get_embedding_model("RETRIEVAL_QUERY")

    def embed_documents(self, texts: list[str]) -> list[list[float]]:
        return self.document_model.embed_documents(texts)

    def embed_query(self, text: str) -> list[float]:
        return self.query_model.embed_query(text)

    async def aembed_documents(
        self, texts: list[str]
    ) -> list[list[float]]:
        return await self.document_model.aembed_documents(texts)

    async def aembed_query(self, text: str) -> list[float]:
        return await self.query_model.aembed_query(text)


def get_retrieval_embeddings() -> GeminiRetrievalEmbeddings:
    return GeminiRetrievalEmbeddings()


async def embed_documents(
    documents: list[Document],
) -> list[list[float]]:
    if not documents:
        raise ValueError("No documents provided for embedding.")

    model = get_embedding_model("RETRIEVAL_DOCUMENT")
    texts = [document.page_content for document in documents]

    return await model.aembed_documents(texts)


async def embed_query(question: str) -> list[float]:
    if not question.strip():
        raise ValueError("Query cannot be empty.")

    model = get_embedding_model("RETRIEVAL_QUERY")
    return await model.aembed_query(question)