from pydantic import BaseModel, Field


class ChatRequest(BaseModel):
    question: str = Field(
        min_length=2,
        max_length=2000,
        description="Question submitted by a portfolio visitor.",
    )


class ChatResponse(BaseModel):
    answer: str
    model: str
