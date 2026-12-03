from fastapi import Header, HTTPException, status
from app.core.config import settings


def verify_internal_key(x_internal_service_key: str = Header(default="")) -> None:
    if not x_internal_service_key or x_internal_service_key != settings.ai_service_internal_key:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid internal service credentials",
        )
