from app.schemas.explanation import ExplanationRequest, ExplanationResponse
from app.services.explanation_service import ExplanationService

_service = ExplanationService()


async def generate_explanation(request: ExplanationRequest) -> ExplanationResponse:
    return await _service.explain(request)
