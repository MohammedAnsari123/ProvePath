from app.schemas.recommendation import RecommendationRequest, RecommendationResponse
from app.services.recommendation_service import RecommendationService

_service = RecommendationService()


async def generate_recommendations(request: RecommendationRequest) -> RecommendationResponse:
    return await _service.recommend(request)
