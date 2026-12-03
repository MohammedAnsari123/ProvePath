import httpx
from app.core.config import settings
from app.providers.base import BaseLLMProvider


class GroqProvider(BaseLLMProvider):
    """Groq OpenAI-compatible REST API provider."""

    BASE_URL = "https://api.groq.com/openai/v1/chat/completions"

    def __init__(self, api_key: str | None = None) -> None:
        self.api_key = api_key if api_key is not None else settings.groq_api_key

    async def generate(self, prompt: str, *, temperature: float = 0.2) -> str:
        if not self.api_key:
            raise ValueError("GROQ_API_KEY is not configured")

        payload = {
            "model": "llama-3.1-8b-instant",
            "messages": [{"role": "user", "content": prompt}],
            "temperature": temperature,
        }
        async with httpx.AsyncClient(timeout=20.0) as client:
            response = await client.post(
                self.BASE_URL,
                headers={"Authorization": f"Bearer {self.api_key}"},
                json=payload,
            )
            response.raise_for_status()
            data = response.json()
            choices = data.get("choices", [])
            return choices[0].get("message", {}).get("content", "") if choices else ""
