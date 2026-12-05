import asyncio
import sys

from app.services.vector_store_service import search_documents


QUESTIONS = [
    "What is Jeya's current role and work experience?",
    "What Python projects has Jeya developed?",
    "What experience does Jeya have with AI agents and Gemini?",
    "What automation work has Jeya done at TCS?",
    "What are Jeya's educational qualifications?",
]


async def main():
    for question in QUESTIONS:
        print("\n" + "=" * 80)
        print("QUESTION:", question)
        print("=" * 80)

        results = await search_documents(question, k=3)

        print("Retrieved documents:", len(results))

        for index, document in enumerate(results, start=1):
            print(f"\n--- Result {index} ---")
            print(document.page_content[:700])

        assert results, f"No results returned for: {question}"

    print("\nSUCCESS: All retrieval quality checks returned results.")


if __name__ == "__main__":
    if sys.platform == "win32":
        asyncio.set_event_loop_policy(
            asyncio.WindowsSelectorEventLoopPolicy()
        )

    asyncio.run(main())