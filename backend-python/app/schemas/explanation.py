from pydantic import BaseModel, Field


class ExplanationRequest(BaseModel):
    questionPrompt: str
    questionType: str
    studentAnswer: str = ""
    expectedSummary: str = ""
    isCorrect: bool = False
    topicName: str = "JavaScript"


class ExplanationResponse(BaseModel):
    explanation: str
    keyTakeaway: str
    recommendedFocus: str = Field(default="")
