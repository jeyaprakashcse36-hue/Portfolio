
import asyncio
import selectors
import sys
from threading import Thread

from langchain_postgres import PGEngine

from app.core.config import get_settings


def configure_pgengine_event_loop() -> None:
    """Configure PGEngine's background loop for Windows async Psycopg."""
    if sys.platform != "win32":
        return

    # PGEngine creates its background loop only once.
    if PGEngine._default_loop is None:
        loop = asyncio.SelectorEventLoop(selectors.SelectSelector())

        PGEngine._default_loop = loop
        PGEngine._default_thread = Thread(
            target=loop.run_forever,
            daemon=True,
        )
        PGEngine._default_thread.start()


def get_pg_engine() -> PGEngine:
    configure_pgengine_event_loop()

    settings = get_settings()

    database_url = settings.database_url.replace(
        "postgresql+psycopg://",
        "postgresql://",
        1,
    )

    return PGEngine.from_connection_string(url=database_url)
