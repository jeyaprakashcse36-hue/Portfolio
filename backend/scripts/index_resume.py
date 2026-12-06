
import asyncio
import uuid

from app.services.document_service import extract_pdf_text
from app.services.chunking_service import split_document
from app.services.vector_store_service import get_vector_store


FILENAME = "Jeya_Prakash_Resume.pdf"
ID_NAMESPACE = uuid.UUID("a2e9b4c1-7f31-4d80-9c42-6b18f3e5a701")


def generate_document_ids(count: int) -> list[str]:
    return [
        str(uuid.uuid5(ID_NAMESPACE, f"{FILENAME}:{index}"))
        for index in range(count)
    ]


async def main():
    print("Extracting resume PDF...")
    text = extract_pdf_text(FILENAME)

    print("Splitting resume into chunks...")
    chunks = split_document(text, source=FILENAME)

    ids = generate_document_ids(len(chunks))

    print(f"Prepared {len(chunks)} chunks.")
    print("Connecting to Neon vector store...")

    vector_store = await get_vector_store()

    print("Removing previous resume chunks...")
    await vector_store.adelete(ids=generate_document_ids(100))

    print("Generating embeddings and indexing resume...")
    inserted_ids = await vector_store.aadd_documents(
        documents=chunks,
        ids=ids,
    )

    print("\nResume indexing completed.")
    print("Expected chunks:", len(chunks))
    print("Inserted IDs:", len(inserted_ids))

    if len(inserted_ids) != len(chunks):
        raise RuntimeError(
            "Inserted chunk count does not match expected count."
        )

    print("Neon resume indexing successful.")


if __name__ == "__main__":
    asyncio.run(main())
