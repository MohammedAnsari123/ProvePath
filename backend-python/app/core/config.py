from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")

    app_env: str = "development"
    port: int = 8000
    ai_service_internal_key: str = "dev-internal-key"
    llm_provider: str = "gemini"
    gemini_api_key: str = ""
    groq_api_key: str = ""
    hf_api_key: str = ""


settings = Settings()
