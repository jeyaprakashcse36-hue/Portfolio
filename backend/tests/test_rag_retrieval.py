
import asyncio

from app.services.vector_store_service import search_documents


async def main():
    questions = [
        "What is Jeya's professional experience?",
        "Which Python backend frameworks does Jeya know?",
        "What automation work did Jeya perform for Enbridge?",
    ]

    for question in questions:
        print("\n" + "=" * 70)
        print("QUESTION:", question)

        documents = await search_documents(question, k=3)

        if not documents:
            print("No relevant documents found.")
            continue

        for index, document in enumerate(documents, start=1):
            print(f"\nRESULT {index}")
            print(document.page_content[:700])


if __name__ == "__main__":
    asyncio.run(main())
