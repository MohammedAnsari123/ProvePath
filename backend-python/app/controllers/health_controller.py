from datetime import datetime, timezone
from app.core.config import settings


def get_health_status() -> dict[str, str]:
    return {
        "status": "ok",
        "service": "provepath-backend-python",
        "environment": settings.app_env,
        "provider": settings.llm_provider,
        "timestamp": datetime.now(timezone.utc).isoformat(),
    }
