"""Application factory for the FastAPI service."""

from fastapi import FastAPI

from .config import Settings, get_settings
from .routers import health


def create_app(settings: Settings | None = None) -> FastAPI:
    """Create and configure the FastAPI application."""

    current_settings = settings or get_settings()
    app = FastAPI(title=current_settings.service_name, version="0.1.0")

    app.include_router(health.router, prefix=current_settings.api_prefix)

    @app.get("/", tags=["root"])
    def read_root() -> dict[str, str]:
        return {"status": "ok", "service": current_settings.service_name}

    return app
