import logging
from app.providers.base import BaseLLMProvider
from app.providers.gemini import GeminiProvider
from app.providers.groq import GroqProvider
from app.providers.huggingface import HuggingFaceProvider

logger = logging.getLogger(__name__)


class ProviderRouter:
    """Tries configured LLM providers in order with fallback."""

    def __init__(self, providers: list[BaseLLMProvider] | None = None) -> None:
        self.providers = providers or [
            GeminiProvider(),
            GroqProvider(),
            HuggingFaceProvider(),
        ]

    @property
    def has_configured_provider(self) -> bool:
        return any(bool(getattr(p, "api_key", "")) for p in self.providers)

    async def generate(self, prompt: str, *, temperature: float = 0.2) -> str | None:
        for provider in self.providers:
            if not getattr(provider, "api_key", ""):
                continue
            try:
                text = await provider.generate(prompt, temperature=temperature)
                if text and text.strip():
                    return text.strip()
            except Exception as exc:  # noqa: BLE001
                logger.warning("Provider %s failed: %s", type(provider).__name__, exc)
        return None
