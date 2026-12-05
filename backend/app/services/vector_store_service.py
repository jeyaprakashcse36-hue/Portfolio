from langchain_core.documents import Document
from langchain_postgres import PGVectorStore

from app.core.database import get_pg_engine
from app.services.embedding_service import get_retrieval_embeddings


TABLE_NAME = "portfolio_documents"
VECTOR_SIZE = 3072


async def initialize_vector_store() -> PGVectorStore:
    """Initialize the vector table for a fresh database."""
    engine = get_pg_engine()

    await engine.ainit_vectorstore_table(
        table_name=TABLE_NAME,
        vector_size=VECTOR_SIZE,
        overwrite_existing=False,
    )

    return await get_vector_store()


async def get_vector_store() -> PGVectorStore:
    """Connect to the existing vector table without recreating it."""
    engine = get_pg_engine()

    return await PGVectorStore.create(
        engine=engine,
        embedding_service=get_retrieval_embeddings(),
        table_name=TABLE_NAME,
    )


async def store_documents(documents: list[Document]) -> list[str]:
    if not documents:
        raise ValueError("No documents provided.")

    vector_store = await get_vector_store()
    return await vector_store.aadd_documents(documents)


async def search_documents(
    question: str,
    k: int = 4,
) -> list[Document]:
    if not question.strip():
        raise ValueError("Search question cannot be empty.")

    vector_store = await get_vector_store()

    return await vector_store.asimilarity_search(
        query=question,
        k=k,
    )
