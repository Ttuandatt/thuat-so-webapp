"""Tử Vi Đẩu Số API router."""
from __future__ import annotations

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field
from typing import Any, Optional

from engines.ziwei_engine import build_output
from engines.ziwei_interpret import interpret_chart

router = APIRouter(prefix="/api/ziwei", tags=["ziwei"])


class ZiweiRequest(BaseModel):
    year: int = Field(..., description="Năm sinh")
    month: int = Field(..., description="Tháng sinh")
    day: int = Field(..., description="Ngày sinh")
    hour: int = Field(0, description="Giờ sinh (0-23)")
    minute: int = Field(0, description="Phút sinh")
    calendar_type: str = Field("solar", description="solar hoặc lunar")
    gender: str = Field(..., description="male hoặc female")
    query_year: Optional[int] = Field(None, description="Năm cần xem lưu niên")
    query_month: Optional[int] = Field(None, description="Tháng lưu niên (âm lịch)")
    is_leap_month: Optional[bool] = Field(None, description="Tháng sinh có phải nhuận không")
    ruleset: Optional[str] = Field(None, description="Bộ quy tắc tính")


@router.post("/chart")
async def compute_chart(req: ZiweiRequest) -> dict[str, Any]:
    """Tính lá số Tử Vi."""
    payload: dict[str, Any] = {
        "birth_time": {
            "year": req.year,
            "month": req.month,
            "day": req.day,
            "hour": req.hour,
            "minute": req.minute,
        },
        "calendar_type": req.calendar_type,
        "gender": req.gender,
    }
    if req.query_year is not None:
        payload["query_year"] = req.query_year
    if req.query_month is not None:
        payload["query_month"] = req.query_month
    if req.is_leap_month is not None:
        payload["is_leap_month"] = req.is_leap_month
    if req.ruleset is not None:
        payload["ruleset"] = req.ruleset

    try:
        result = build_output(payload)
    except Exception as exc:
        raise HTTPException(status_code=422, detail=str(exc))

    return result


@router.post("/interpret")
async def interpret(req: ZiweiRequest) -> dict[str, Any]:
    """Luận giải lá số Tử Vi."""
    payload: dict[str, Any] = {
        "birth_time": {
            "year": req.year, "month": req.month, "day": req.day,
            "hour": req.hour, "minute": req.minute,
        },
        "calendar_type": req.calendar_type,
        "gender": req.gender,
    }
    if req.query_year is not None:
        payload["query_year"] = req.query_year
    if req.is_leap_month is not None:
        payload["is_leap_month"] = req.is_leap_month

    try:
        chart_data = build_output(payload)
        interpretation = interpret_chart(chart_data)
    except Exception as exc:
        raise HTTPException(status_code=422, detail=str(exc))

    return interpretation
