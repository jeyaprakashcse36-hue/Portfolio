import asyncio

from google import genai

from app.core.config import get_settings


async def main():
    settings = get_settings()

    print("Testing model:", settings.gemini_model)

    async with genai.Client(
        api_key=settings.gemini_api_key
    ).aio as client:

        response = await client.models.generate_content(
            model=settings.gemini_model,
            contents="Reply with: Gemini model connection successful",
        )

        print("Response:", response.text)


if __name__ == "__main__":
    asyncio.run(main())