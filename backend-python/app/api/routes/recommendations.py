from fastapi import APIRouter, Depends
from app.controllers.recommendation_controller import generate_recommendations
from app.core.security import verify_internal_key
from app.schemas.recommendation import RecommendationRequest, RecommendationResponse

router = APIRouter(prefix="/api/v1", tags=["recommendations"])


@router.post(
    "/recommendations",
    response_model=RecommendationResponse,
    dependencies=[Depends(verify_internal_key)],
)
async def recommendations_endpoint(request: RecommendationRequest) -> RecommendationResponse:
    return await generate_recommendations(request)


@router.post(
    "/learning-roadmap",
    response_model=RecommendationResponse,
    dependencies=[Depends(verify_internal_key)],
)
async def learning_roadmap_endpoint(request: RecommendationRequest) -> RecommendationResponse:
    return await generate_recommendations(request)
