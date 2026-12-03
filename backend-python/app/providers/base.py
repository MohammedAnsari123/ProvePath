from abc import ABC, abstractmethod


class BaseLLMProvider(ABC):
    """Abstract interface for hosted LLM inference providers."""

    @abstractmethod
    async def generate(self, prompt: str, *, temperature: float = 0.2) -> str:
        """Generate a text completion for a given prompt."""
