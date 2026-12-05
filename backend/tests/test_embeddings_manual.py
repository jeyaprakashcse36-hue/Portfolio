
import asyncio

from app.services.document_service import extract_pdf_text
from app.services.chunking_service import split_document
from app.services.embedding_service import embed_documents, embed_query


async def main():
    print("Extracting resume...")

    text = extract_pdf_text("Jeya_Prakash_Resume.pdf")

    chunks = split_document(
        text,
        "Jeya_Prakash_Resume.pdf",
    )

    print("Total chunks:", len(chunks))
    print("\nGenerating document embeddings...")

    vectors = await embed_documents(chunks)

    print("Total vectors:", len(vectors))
    print("Vector dimensions:", len(vectors[0]))

    print("\nTesting query embedding...")

    query_vector = await embed_query(
        "What Python backend projects has Jeya developed?"
    )

    print("Query vector dimensions:", len(query_vector))

    assert len(vectors) == len(chunks)
    assert len(vectors[0]) == len(query_vector)

    print("\nSUCCESS: Document and query embeddings match.")


if __name__ == "__main__":
    asyncio.run(main())
