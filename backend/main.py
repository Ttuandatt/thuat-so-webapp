"""Numerologist API — FastAPI backend."""
from __future__ import annotations

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.routers import ziwei, qimen

app = FastAPI(
    title="Numerologist API",
    description="API cho Tử Vi Đẩu Số, Kỳ Môn Độn Giáp, Bát Tự",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(ziwei.router)
app.include_router(qimen.router)


@app.get("/api/health")
async def health():
    return {"status": "ok", "engines": ["ziwei", "qimen"]}
