from __future__ import annotations

import os
from contextlib import asynccontextmanager
from pathlib import Path
from typing import Optional

import pandas as pd
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware

from model_service import CropModelService, ModelServiceError
from schemas import (
    CropsResponse,
    DatasetResponse,
    DatasetRow,
    HealthResponse,
    ModelInfoResponse,
    RecommendationResponse,
    SoilInput,
)

DATASET_PATH = (
    Path(__file__).resolve().parent.parent / "dataset" / "Crop_recommendation.csv"
)
_dataset_df: Optional[pd.DataFrame] = None


def _get_dataset_df() -> pd.DataFrame:
    global _dataset_df
    if _dataset_df is None:
        if not DATASET_PATH.exists():
            raise HTTPException(
                status_code=404,
                detail=f"Training dataset not found at {DATASET_PATH}",
            )
        _dataset_df = pd.read_csv(DATASET_PATH)
    return _dataset_df

model_service: Optional[CropModelService] = None


@asynccontextmanager
async def lifespan(_: FastAPI):
    global model_service
    model_service = CropModelService()
    yield


app = FastAPI(
    title="AgriMind AI — Crop Recommendation API",
    description=(
        "REST API serving real crop recommendations from the trained "
        "`agrimind_crop_model.pkl` machine learning artifact."
    ),
    version="1.0.0",
    lifespan=lifespan,
)

allowed_origins_env = os.getenv(
    "AGRIMIND_CORS_ORIGINS",
    "http://localhost:3000,http://127.0.0.1:3000",
)
allowed_origins = [o.strip() for o in allowed_origins_env.split(",") if o.strip()]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def _get_service() -> CropModelService:
    global model_service
    if model_service is None:
        model_service = CropModelService()
    return model_service


@app.get("/", tags=["Root"])
def root():
    return {
        "name": "AgriMind AI API",
        "tagline": "Smart Decisions. Better Harvests.",
        "docs": "/docs",
        "health": "/api/health",
    }


@app.get("/api/health", response_model=HealthResponse, tags=["System"])
def health_check() -> HealthResponse:
    svc = _get_service()
    if svc.loaded:
        return HealthResponse(
            status="ok",
            model_loaded=True,
            model_name=svc.model_name,
        )
    return HealthResponse(
        status="error",
        model_loaded=False,
        model_name=None,
        error=svc.load_error or "Unknown model loading error.",
    )


@app.get("/api/model-info", response_model=ModelInfoResponse, tags=["Model"])
def get_model_info() -> ModelInfoResponse:
    svc = _get_service()
    try:
        return svc.get_model_info()
    except ModelServiceError as exc:
        raise HTTPException(status_code=503, detail=str(exc)) from exc


@app.get("/api/crops", response_model=CropsResponse, tags=["Model"])
def get_crops() -> CropsResponse:
    svc = _get_service()
    try:
        crops = svc.get_crops()
        return CropsResponse(count=len(crops), crops=crops)
    except ModelServiceError as exc:
        raise HTTPException(status_code=503, detail=str(exc)) from exc


@app.get("/api/dataset", response_model=DatasetResponse, tags=["Dataset"])
def get_dataset(
    crop: Optional[str] = Query(default=None, description="Filter by crop label"),
    search: Optional[str] = Query(default=None, description="Search by crop label"),
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=25, ge=5, le=100),
) -> DatasetResponse:
    df = _get_dataset_df()
    all_crops = sorted(df["label"].astype(str).unique().tolist())

    filtered = df
    if crop and crop.lower() != "all":
        filtered = filtered[filtered["label"].str.lower() == crop.strip().lower()]
    if search and search.strip():
        term = search.strip().lower()
        filtered = filtered[filtered["label"].str.lower().str.contains(term, na=False)]

    total = len(filtered)
    total_pages = max(1, (total + page_size - 1) // page_size)
    safe_page = min(page, total_pages)
    start = (safe_page - 1) * page_size
    end = start + page_size

    rows: list[DatasetRow] = []
    for idx, rec in filtered.iloc[start:end].iterrows():
        rows.append(
            DatasetRow(
                row_id=int(idx) + 1,
                N=round(float(rec["N"]), 2),
                P=round(float(rec["P"]), 2),
                K=round(float(rec["K"]), 2),
                temperature=round(float(rec["temperature"]), 2),
                humidity=round(float(rec["humidity"]), 2),
                ph=round(float(rec["ph"]), 2),
                rainfall=round(float(rec["rainfall"]), 2),
                label=str(rec["label"]),
            )
        )

    return DatasetResponse(
        total=total,
        page=safe_page,
        page_size=page_size,
        total_pages=total_pages,
        crops=all_crops,
        rows=rows,
    )


@app.post(
    "/api/recommend",
    response_model=RecommendationResponse,
    tags=["Prediction"],
)
def recommend_crop(payload: SoilInput) -> RecommendationResponse:
    svc = _get_service()
    try:
        return svc.predict(payload, top_k=5)
    except ModelServiceError as exc:
        raise HTTPException(status_code=503, detail=str(exc)) from exc
    except Exception as exc:  # noqa: BLE001
        raise HTTPException(
            status_code=500,
            detail=f"Unexpected prediction error: {exc}",
        ) from exc
