
from langchain_postgres import PGEngine

from app.core.config import get_settings


def get_pg_engine() -> PGEngine:
    settings = get_settings()

    database_url = settings.database_url.replace(
        "postgresql+psycopg://",
        "postgresql://",
        1,
    )

    return PGEngine.from_connection_string(url=database_url)
