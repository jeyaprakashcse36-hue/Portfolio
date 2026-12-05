
import asyncio
import sys

from app.services.document_service import extract_pdf_text
from app.services.chunking_service import split_document
from app.services.vector_store_service import store_documents


async def main():
    print("Extracting resume...")

    text = extract_pdf_text("Jeya_Prakash_Resume.pdf")

    chunks = split_document(
        text,
        source="Jeya_Prakash_Resume.pdf",
    )

    print("Resume chunks:", len(chunks))

    print("Storing resume embeddings in PostgreSQL...")

    ids = await store_documents(chunks)

    print("Stored document count:", len(ids))
    print("Generated document IDs:", ids)

    assert len(ids) == len(chunks)

    print("\nSUCCESS: Resume indexed in PostgreSQL.")


if __name__ == "__main__":
    if sys.platform == "win32":
        asyncio.set_event_loop_policy(
            asyncio.WindowsSelectorEventLoopPolicy()
        )

    asyncio.run(main())
