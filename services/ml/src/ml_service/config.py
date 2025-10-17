"""Configuration management for the ML service."""

from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Application configuration loaded from environment variables."""

    environment: str = "development"
    api_prefix: str = "/api"
    service_name: str = "ML Service"
    model_path: str = "models/example.onnx"

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")


@lru_cache()
def get_settings() -> Settings:
    """Return a cached Settings instance."""

    return Settings()
