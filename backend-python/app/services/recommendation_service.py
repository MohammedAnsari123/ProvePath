from pathlib import Path
from app.providers.gemini import GeminiProvider
from app.schemas.recommendation import (
    RecommendationItem,
    RecommendationRequest,
    RecommendationResponse,
)

PROMPT_PATH = Path(__file__).resolve().parent.parent / "prompts" / "learning_roadmap.txt"


class RecommendationService:
    def __init__(self, provider: GeminiProvider | None = None) -> None:
        self.provider = provider or GeminiProvider()

    async def recommend(self, request: RecommendationRequest) -> RecommendationResponse:
        sorted_topics = sorted(request.weakTopics, key=lambda t: t.score)
        items = [
            RecommendationItem(
                topic=t.name,
                priority=idx + 1,
                action=f"Practice {t.name} exercises (current score: {t.score:.0f}%)",
                resources=[f"MDN Web Docs: {t.name}", f"ProvePath {t.name} Practice Set"],
            )
            for idx, t in enumerate(sorted_topics)
        ]

        if not self.provider.api_key or not sorted_topics:
            summary = (
                f"Prioritize {sorted_topics[0].name} first, then work through remaining weak topics."
                if sorted_topics
                else "Great work — no major weak topics detected."
            )
            return RecommendationResponse(recommendations=items, summary=summary)

        template = PROMPT_PATH.read_text(encoding="utf-8")
        weak_str = "\n".join(f"- {t.name}: {t.score:.0f}%" for t in sorted_topics)
        prompt = template.format(
            weak_topics=weak_str,
            attempt_summary=request.attemptSummary or "Recent assessment",
        )
        summary = await self.provider.generate(prompt)
        return RecommendationResponse(recommendations=items, summary=summary.strip())
