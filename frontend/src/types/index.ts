export interface SoilInput {
  N: number;
  P: number;
  K: number;
  temperature: number;
  humidity: number;
  ph: number;
  rainfall: number;
}

export interface CropPredictionItem {
  crop: string;
  confidence: number | null;
  rank: number;
}

export interface RecommendationResponse {
  recommended_crop: string;
  top_recommendations: CropPredictionItem[];
  confidence_scores: Record<string, number> | null;
  supports_probability: boolean;
  model_name: string;
  model_type: string;
  feature_columns: string[];
  input_parameters: SoilInput;
  predicted_at: string;
  disclaimer: string;
}

export interface ModelInfoResponse {
  model_name: string;
  model_type: string;
  artifact_format: string;
  feature_columns: string[];
  num_classes: number;
  classes: string[];
  supports_probability: boolean;
  has_label_encoder: boolean;
  model_file_path: string;
  n_estimators?: number | null;
  sklearn_version?: string | null;
}

export interface HealthResponse {
  status: string;
  model_loaded: boolean;
  model_name: string | null;
  error: string | null;
}

export interface CropsResponse {
  count: number;
  crops: string[];
}

export interface DatasetRow {
  row_id: number;
  N: number;
  P: number;
  K: number;
  temperature: number;
  humidity: number;
  ph: number;
  rainfall: number;
  label: string;
}

export interface DatasetResponse {
  total: number;
  page: number;
  page_size: number;
  total_pages: number;
  crops: string[];
  rows: DatasetRow[];
}

export interface SavedRecommendation extends RecommendationResponse {
  id: string;
  savedAt: string;
  label?: string;
}

export interface ToastMessage {
  id: string;
  type: "success" | "error" | "info";
  title: string;
  description?: string;
}
