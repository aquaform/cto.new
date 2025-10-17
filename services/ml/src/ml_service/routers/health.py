"""Health check endpoints."""

from fastapi import APIRouter

from ..config import get_settings

router = APIRouter(tags=["health"])


@router.get("/health", summary="Service health check")
def health_check() -> dict[str, str]:
    """Return basic service health information."""

    settings = get_settings()
    return {
        "status": "ok",
        "environment": settings.environment,
    }
