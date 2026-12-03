from pydantic import BaseModel, Field


class WeakTopic(BaseModel):
    name: str
    score: float


class RecommendationRequest(BaseModel):
    userId: str
    weakTopics: list[WeakTopic] = Field(default_factory=list)
    attemptSummary: str = ""


class RecommendationItem(BaseModel):
    topic: str
    priority: int
    action: str
    resources: list[str] = Field(default_factory=list)


class RecommendationResponse(BaseModel):
    recommendations: list[RecommendationItem]
    summary: str
