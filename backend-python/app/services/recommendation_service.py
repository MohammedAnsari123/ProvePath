from pathlib import Path
from app.providers.router import ProviderRouter
from app.schemas.recommendation import (
    RecommendationItem,
    RecommendationRequest,
    RecommendationResponse,
)

PROMPT_PATH = Path(__file__).resolve().parent.parent / "prompts" / "learning_roadmap.txt"


class RecommendationService:
    def __init__(self, router: ProviderRouter | None = None) -> None:
        self.router = router or ProviderRouter()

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

        if not sorted_topics:
            return RecommendationResponse(
                recommendations=items,
                summary="Great work — no major weak topics detected.",
            )

        template = PROMPT_PATH.read_text(encoding="utf-8")
        weak_str = "\n".join(f"- {t.name}: {t.score:.0f}%" for t in sorted_topics)
        prompt = template.format(
            weak_topics=weak_str,
            attempt_summary=request.attemptSummary or "Recent assessment",
        )
        summary = await self.router.generate(prompt)
        if not summary:
            summary = f"Prioritize {sorted_topics[0].name} first, then work through remaining weak topics."

        return RecommendationResponse(recommendations=items, summary=summary)
