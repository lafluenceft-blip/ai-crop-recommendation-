from __future__ import annotations

import os
import pickle
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Optional

import joblib
import numpy as np
import pandas as pd

from schemas import (
    CropPredictionItem,
    ModelInfoResponse,
    RecommendationResponse,
    SoilInput,
)

DEFAULT_FEATURE_COLUMNS = [
    "N",
    "P",
    "K",
    "temperature",
    "humidity",
    "ph",
    "rainfall",
]

BASE_DIR = Path(__file__).resolve().parent
DEFAULT_MODEL_PATH = BASE_DIR / "models" / "agrimind_crop_model.pkl"


class ModelServiceError(RuntimeError):
    """Raised when the trained model artifact cannot be loaded or executed."""


class CropModelService:
    """Loads the uploaded trained ML model artifact and runs real predictions."""

    def __init__(self, model_path: Optional[Path] = None) -> None:
        env_path = os.getenv("AGRIMIND_MODEL_PATH")
        self.model_path: Path = (
            Path(env_path) if env_path else (model_path or DEFAULT_MODEL_PATH)
        )
        self.model: Any = None
        self.label_encoder: Any = None
        self.feature_columns: list[str] = list(DEFAULT_FEATURE_COLUMNS)
        self.model_name: str = ""
        self.model_type: str = ""
        self.artifact_format: str = ""
        self.classes: list[str] = []
        self.supports_probability: bool = False
        self.loaded: bool = False
        self.load_error: Optional[str] = None
        self._load_artifact()

    def _load_artifact(self) -> None:
        if not self.model_path.exists():
            self.load_error = f"Model file not found at: {self.model_path}"
            return

        obj: Any = None
        load_errors: list[str] = []

        # Try joblib first, then standard pickle (supports both joblib and pickle dumps)
        try:
            obj = joblib.load(self.model_path)
        except Exception as exc:  # noqa: BLE001
            load_errors.append(f"joblib: {exc}")

        if obj is None:
            try:
                with open(self.model_path, "rb") as f:
                    obj = pickle.load(f)
            except Exception as exc:  # noqa: BLE001
                load_errors.append(f"pickle: {exc}")

        if obj is None:
            self.load_error = (
                "Failed to load model artifact (" + "; ".join(load_errors) + ")"
            )
            return

        try:
            if isinstance(obj, dict) and "model" in obj:
                self.artifact_format = "dict_bundle"
                self.model = obj["model"]
                self.label_encoder = obj.get("label_encoder")
                bundle_cols = obj.get("feature_columns")
                if bundle_cols:
                    self.feature_columns = [str(c) for c in bundle_cols]
                elif hasattr(self.model, "feature_names_in_"):
                    self.feature_columns = [
                        str(c) for c in self.model.feature_names_in_
                    ]
                self.model_type = type(self.model).__name__
                self.model_name = str(obj.get("model_name") or self.model_type)
            else:
                self.artifact_format = "direct_estimator"
                self.model = obj
                self.label_encoder = None
                if hasattr(self.model, "feature_names_in_"):
                    self.feature_columns = [
                        str(c) for c in self.model.feature_names_in_
                    ]
                else:
                    self.feature_columns = list(DEFAULT_FEATURE_COLUMNS)
                self.model_type = type(self.model).__name__
                self.model_name = self.model_type

            self.supports_probability = callable(
                getattr(self.model, "predict_proba", None)
            )
            self.classes = self._resolve_classes()
            self.loaded = True
            self.load_error = None
        except Exception as exc:  # noqa: BLE001
            self.load_error = f"Failed to inspect loaded model artifact: {exc}"
            self.loaded = False

    def _resolve_classes(self) -> list[str]:
        if self.label_encoder is not None and hasattr(self.label_encoder, "classes_"):
            return [str(c) for c in self.label_encoder.classes_]
        if hasattr(self.model, "classes_"):
            return [str(c) for c in self.model.classes_]
        return []

    def _decode_label(self, raw_label: Any) -> str:
        if self.label_encoder is not None:
            try:
                decoded = self.label_encoder.inverse_transform([raw_label])
                return str(decoded[0])
            except Exception:  # noqa: BLE001
                return str(raw_label)
        return str(raw_label)

    def _build_feature_frame(self, soil: SoilInput) -> pd.DataFrame:
        payload = soil.model_dump()
        ordered_values = []
        for col in self.feature_columns:
            if col not in payload:
                # Try case-insensitive fallback for matching feature names
                match = next(
                    (k for k in payload.keys() if k.lower() == col.lower()),
                    None,
                )
                if match is None:
                    raise ModelServiceError(
                        f"Missing required model feature '{col}' in request payload."
                    )
                ordered_values.append(float(payload[match]))
            else:
                ordered_values.append(float(payload[col]))

        if hasattr(self.model, "feature_names_in_"):
            return pd.DataFrame([ordered_values], columns=self.feature_columns)
        return pd.DataFrame([ordered_values], columns=self.feature_columns)

    def get_model_info(self) -> ModelInfoResponse:
        if not self.loaded:
            raise ModelServiceError(self.load_error or "Model is not loaded.")
        import sklearn

        n_estimators = getattr(self.model, "n_estimators", None)
        return ModelInfoResponse(
            model_name=self.model_name,
            model_type=self.model_type,
            artifact_format=self.artifact_format,
            feature_columns=self.feature_columns,
            num_classes=len(self.classes),
            classes=sorted(self.classes),
            supports_probability=self.supports_probability,
            has_label_encoder=self.label_encoder is not None,
            model_file_path=str(self.model_path.name),
            n_estimators=int(n_estimators) if isinstance(n_estimators, (int, np.integer)) else None,
            sklearn_version=sklearn.__version__,
        )

    def get_crops(self) -> list[str]:
        if not self.loaded:
            raise ModelServiceError(self.load_error or "Model is not loaded.")
        return sorted(self.classes)

    def predict(self, soil: SoilInput, top_k: int = 5) -> RecommendationResponse:
        if not self.loaded:
            raise ModelServiceError(self.load_error or "Model is not loaded.")

        X = self._build_feature_frame(soil)

        try:
            raw_pred = self.model.predict(X)
            primary_crop = self._decode_label(raw_pred[0])
        except Exception as exc:  # noqa: BLE001
            raise ModelServiceError(f"Model prediction failed: {exc}") from exc

        top_items: list[CropPredictionItem] = []
        confidence_map: Optional[dict[str, float]] = None

        if self.supports_probability:
            try:
                proba = np.asarray(self.model.predict_proba(X)[0], dtype=float)
                model_classes = (
                    self.model.classes_
                    if hasattr(self.model, "classes_")
                    else np.arange(len(proba))
                )
                ranked_idx = np.argsort(proba)[::-1]
                confidence_map = {}
                for rank_num, idx in enumerate(ranked_idx[:top_k], start=1):
                    crop_name = self._decode_label(model_classes[idx])
                    score = float(proba[idx])
                    confidence_map[crop_name] = round(score, 6)
                    top_items.append(
                        CropPredictionItem(
                            crop=crop_name,
                            confidence=round(score, 6),
                            rank=rank_num,
                        )
                    )
                # Ensure primary crop matches argmax if probabilities exist
                if top_items:
                    primary_crop = top_items[0].crop
            except Exception as exc:  # noqa: BLE001
                raise ModelServiceError(
                    f"Model probability estimation failed: {exc}"
                ) from exc
        else:
            top_items.append(
                CropPredictionItem(
                    crop=primary_crop,
                    confidence=None,
                    rank=1,
                )
            )

        return RecommendationResponse(
            recommended_crop=primary_crop,
            top_recommendations=top_items,
            confidence_scores=confidence_map,
            supports_probability=self.supports_probability,
            model_name=self.model_name,
            model_type=self.model_type,
            feature_columns=self.feature_columns,
            input_parameters=soil,
            predicted_at=datetime.now(timezone.utc),
        )
