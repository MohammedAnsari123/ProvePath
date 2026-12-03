from pathlib import Path
from app.providers.gemini import GeminiProvider
from app.schemas.explanation import ExplanationRequest, ExplanationResponse

PROMPT_PATH = Path(__file__).resolve().parent.parent / "prompts" / "answer_evaluation.txt"


class ExplanationService:
    def __init__(self, provider: GeminiProvider | None = None) -> None:
        self.provider = provider or GeminiProvider()

    async def explain(self, request: ExplanationRequest) -> ExplanationResponse:
        template = PROMPT_PATH.read_text(encoding="utf-8")
        prompt = template.format(
            topic_name=request.topicName,
            question_type=request.questionType,
            question_prompt=request.questionPrompt,
            student_answer=request.studentAnswer or "(no answer)",
            expected_summary=request.expectedSummary or "(not provided)",
            result_label="Correct" if request.isCorrect else "Incorrect",
        )

        if not self.provider.api_key:
            return ExplanationResponse(
                explanation=(
                    f"For {request.topicName}, compare your answer against the expected behavior: "
                    f"{request.expectedSummary or 'review the core concept'}."
                ),
                keyTakeaway=f"Review {request.topicName} fundamentals and trace execution step by step.",
                recommendedFocus=request.topicName,
            )

        text = await self.provider.generate(prompt)
        return ExplanationResponse(
            explanation=text.strip(),
            keyTakeaway=f"Focus on {request.topicName} execution rules.",
            recommendedFocus=request.topicName,
        )
