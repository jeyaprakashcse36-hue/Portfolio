from fastapi import FastAPI

from app.api.routes.chat import router as chat_router

app = FastAPI(
    title="Jeya AI Portfolio API",
    description="Backend API for the AI-powered professional portfolio.",
    version="0.2.0",
)


@app.get("/", tags=["General"])
async def root():
    return {
        "message": "Welcome to Jeya AI Portfolio API",
        "status": "running",
    }


@app.get("/api/v1/health", tags=["Health"])
async def health_check():
    return {
        "status": "ok",
        "service": "jeya-ai-portfolio-api",
        "version": "0.2.0",
    }


app.include_router(
    chat_router,
    prefix="/api/v1",
    tags=["Chat"],
)
