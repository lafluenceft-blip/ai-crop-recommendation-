import {
  CropsResponse,
  DatasetResponse,
  HealthResponse,
  ModelInfoResponse,
  RecommendationResponse,
  SoilInput,
} from "@/types";

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") || "http://127.0.0.1:8000";

export class ApiError extends Error {
  status: number;
  detail: string;

  constructor(status: number, detail: string) {
    super(detail);
    this.status = status;
    this.detail = detail;
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_BASE}${path}`, {
      ...init,
      headers: {
        "Content-Type": "application/json",
        ...(init?.headers || {}),
      },
      cache: "no-store",
    });
  } catch {
    throw new ApiError(
      0,
      `Unable to reach the AgriMind AI backend at ${API_BASE}. Make sure the FastAPI server is running.`
    );
  }

  if (!response.ok) {
    let detail = `Request failed (${response.status})`;
    try {
      const body = await response.json();
      if (typeof body?.detail === "string") {
        detail = body.detail;
      } else if (Array.isArray(body?.detail)) {
        detail = body.detail
          .map((item: { loc?: string[]; msg?: string }) => {
            const field = item.loc ? item.loc[item.loc.length - 1] : "input";
            return `${field}: ${item.msg}`;
          })
          .join(" • ");
      }
    } catch {
      // ignore json parse failure
    }
    throw new ApiError(response.status, detail);
  }

  return (await response.json()) as T;
}

export const api = {
  baseUrl: API_BASE,
  health: () => request<HealthResponse>("/api/health"),
  modelInfo: () => request<ModelInfoResponse>("/api/model-info"),
  crops: () => request<CropsResponse>("/api/crops"),
  dataset: (params?: { crop?: string; search?: string; page?: number; page_size?: number }) => {
    const qs = new URLSearchParams();
    if (params?.crop && params.crop !== "all") qs.set("crop", params.crop);
    if (params?.search) qs.set("search", params.search);
    if (params?.page) qs.set("page", String(params.page));
    if (params?.page_size) qs.set("page_size", String(params.page_size));
    const query = qs.toString();
    return request<DatasetResponse>(`/api/dataset${query ? `?${query}` : ""}`);
  },
  recommend: (payload: SoilInput) =>
    request<RecommendationResponse>("/api/recommend", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
};
