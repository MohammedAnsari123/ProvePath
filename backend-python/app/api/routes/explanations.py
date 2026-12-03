from fastapi import APIRouter, Depends
from app.controllers.explanation_controller import generate_explanation
from app.core.security import verify_internal_key
from app.schemas.explanation import ExplanationRequest, ExplanationResponse

router = APIRouter(prefix="/api/v1", tags=["explanations"])


@router.post(
    "/explanations",
    response_model=ExplanationResponse,
    dependencies=[Depends(verify_internal_key)],
)
async def explanations_endpoint(request: ExplanationRequest) -> ExplanationResponse:
    return await generate_explanation(request)
