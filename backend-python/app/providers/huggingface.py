import httpx
from app.core.config import settings
from app.providers.base import BaseLLMProvider


class HuggingFaceProvider(BaseLLMProvider):
    """Hugging Face Inference API provider."""

    BASE_URL = "https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.3"

    def __init__(self, api_key: str | None = None) -> None:
        self.api_key = api_key if api_key is not None else settings.hf_api_key

    async def generate(self, prompt: str, *, temperature: float = 0.2) -> str:
        if not self.api_key:
            raise ValueError("HF_API_KEY is not configured")

        payload = {
            "inputs": prompt,
            "parameters": {"temperature": max(0.01, temperature), "max_new_tokens": 400},
        }
        async with httpx.AsyncClient(timeout=25.0) as client:
            response = await client.post(
                self.BASE_URL,
                headers={"Authorization": f"Bearer {self.api_key}"},
                json=payload,
            )
            response.raise_for_status()
            data = response.json()
            if isinstance(data, list) and data:
                return data[0].get("generated_text", "")
            return ""
