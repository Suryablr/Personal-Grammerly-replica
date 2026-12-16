from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "PrivateWrite API"
    languagetool_url: str = "http://127.0.0.1:8010"
    default_language: str = "en-GB"
    max_text_chars: int = 30_000
    request_timeout_seconds: float = 12.0

    model_config = SettingsConfigDict(env_file=".env", extra="ignore")


settings = Settings()
