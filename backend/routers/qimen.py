"""Kỳ Môn Độn Giáp API router."""
from __future__ import annotations

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field
from typing import Any, Optional

from backend.engines.qimen_engine import build_output

router = APIRouter(prefix="/api/qimen", tags=["qimen"])


class QimenRequest(BaseModel):
    time_input: str = Field(..., description="Thời gian khởi quẻ, VD: '2026-11-27 14:56'")
    calendar_type: str = Field("solar", description="solar hoặc lunar")
    question_type: Optional[str] = Field(None, description="Loại câu hỏi")
    question_goal: Optional[str] = Field(None, description="Mục đích hỏi")
    location: Optional[dict[str, Any]] = Field(None, description="Vị trí: {country, city, timezone}")
    ruleset: Optional[str] = Field(None, description="Bộ quy tắc")


@router.post("/chart")
async def compute_chart(req: QimenRequest) -> dict[str, Any]:
    """Lập bàn Kỳ Môn Độn Giáp."""
    payload: dict[str, Any] = {
        "time_input": req.time_input,
        "calendar_type": req.calendar_type,
    }
    if req.question_type is not None:
        payload["question_type"] = req.question_type
    if req.question_goal is not None:
        payload["question_goal"] = req.question_goal
    if req.location is not None:
        payload["location"] = req.location
    if req.ruleset is not None:
        payload["ruleset"] = req.ruleset

    try:
        result = build_output(payload)
    except Exception as exc:
        raise HTTPException(status_code=422, detail=str(exc))

    return result
