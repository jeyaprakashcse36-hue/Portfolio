
import logging

from fastapi import APIRouter, HTTPException, status

from app.core.config import get_settings
from app.schemas.chat import ChatRequest, ChatResponse
from app.services.gemini_service import (
    GeminiConfigurationError,
    generate_answer,
)
from app.services.vector_store_service import search_documents

logger = logging.getLogger(__name__)

router = APIRouter()


@router.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    try:
        # Retrieve relevant portfolio documents.
        documents = await search_documents(
            request.question,
            k=4,
        )

        # Combine retrieved chunks into one context.
        context = "\n\n".join(
            document.page_content
            for document in documents
        )

        # Generate an answer grounded in the retrieved context.
        answer = await generate_answer(
            request.question,
            context,
        )

        return ChatResponse(
            answer=answer,
            model=get_settings().gemini_model,
        )

    except GeminiConfigurationError as exc:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail=str(exc),
        ) from exc

    except Exception as exc:
        logger.exception("RAG chat request failed")

        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail=(
                "Portfolio chatbot request failed. "
                "Check the backend logs."
            ),
        ) from exc
