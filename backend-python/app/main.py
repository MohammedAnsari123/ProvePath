from fastapi import FastAPI
from app.api.routes.explanations import router as explanations_router
from app.api.routes.health import router as health_router
from app.api.routes.recommendations import router as recommendations_router
from app.core.logging import configure_logging

configure_logging()

app = FastAPI(
    title="ProvePath AI Service",
    version="0.1.0",
    description="AI explanations, skill-gap analysis, and learning recommendations for ProvePath.",
)

app.include_router(health_router)
app.include_router(explanations_router)
app.include_router(recommendations_router)
