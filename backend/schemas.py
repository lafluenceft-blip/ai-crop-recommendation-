from __future__ import annotations

from datetime import datetime
from typing import Optional

from pydantic import BaseModel, Field


class SoilInput(BaseModel):
    N: float = Field(
        ...,
        ge=0,
        le=300,
        description="Nitrogen content ratio in soil (kg/ha)",
        examples=[90],
    )
    P: float = Field(
        ...,
        ge=0,
        le=300,
        description="Phosphorus content ratio in soil (kg/ha)",
        examples=[42],
    )
    K: float = Field(
        ...,
        ge=0,
        le=300,
        description="Potassium content ratio in soil (kg/ha)",
        examples=[43],
    )
    temperature: float = Field(
        ...,
        ge=-10,
        le=60,
        description="Ambient temperature in degrees Celsius (°C)",
        examples=[20.8],
    )
    humidity: float = Field(
        ...,
        ge=0,
        le=100,
        description="Relative humidity in percentage (%)",
        examples=[82.0],
    )
    ph: float = Field(
        ...,
        ge=0,
        le=14,
        description="Soil pH level (0–14 scale)",
        examples=[6.5],
    )
    rainfall: float = Field(
        ...,
        ge=0,
        le=1000,
        description="Rainfall amount in millimeters (mm)",
        examples=[202.0],
    )


class CropPredictionItem(BaseModel):
    crop: str
    confidence: Optional[float] = Field(
        default=None,
        description="Model probability estimate (0 to 1). Not a guarantee of yield or agricultural success.",
    )
    rank: int


class RecommendationResponse(BaseModel):
    recommended_crop: str
    top_recommendations: list[CropPredictionItem]
    confidence_scores: Optional[dict[str, float]] = None
    supports_probability: bool
    model_name: str
    model_type: str
    feature_columns: list[str]
    input_parameters: SoilInput
    predicted_at: datetime
    disclaimer: str = (
        "Model confidence reflects the trained classifier's probability estimate for the provided "
        "inputs. It is not a guarantee of crop yield or cultivation success. Consult local agronomic "
        "guidance before making planting decisions."
    )


class HealthResponse(BaseModel):
    status: str
    model_loaded: bool
    model_name: Optional[str] = None
    error: Optional[str] = None


class ModelInfoResponse(BaseModel):
    model_name: str
    model_type: str
    artifact_format: str
    feature_columns: list[str]
    num_classes: int
    classes: list[str]
    supports_probability: bool
    has_label_encoder: bool
    model_file_path: str
    n_estimators: Optional[int] = None
    sklearn_version: Optional[str] = None


class CropsResponse(BaseModel):
    count: int
    crops: list[str]


class DatasetRow(BaseModel):
    row_id: int
    N: float
    P: float
    K: float
    temperature: float
    humidity: float
    ph: float
    rainfall: float
    label: str


class DatasetResponse(BaseModel):
    total: int
    page: int
    page_size: int
    total_pages: int
    crops: list[str]
    rows: list[DatasetRow]

