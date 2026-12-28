"use client";

import React from "react";
import {
  CheckCircle2,
  Cpu,
  Database,
  RefreshCw,
  Server,
  Trash2,
  XCircle,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { useApp } from "@/context/AppContext";
import { api } from "@/lib/api";

export default function SettingsPage() {
  const {
    modelInfo,
    health,
    apiLoading,
    apiError,
    refreshBackendStatus,
    history,
    clearHistory,
    notify,
  } = useApp();

  const isOnline = health?.status === "ok" && health?.model_loaded;

  const handleRefresh = async () => {
    await refreshBackendStatus();
    notify("info", "Status refreshed", "Checked FastAPI backend and ML artifact.");
  };

  return (
    <AppShell>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#5E9E26]">
            Configuration
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-[#0F1F0D] sm:text-3xl">
            Settings &amp; Model Status
          </h1>
          <p className="mt-1 text-sm text-[#5E6A5A]">
            Inspect the live FastAPI connection, loaded ML artifact metadata, and local workspace data.
          </p>
        </div>

        <button
          type="button"
          onClick={handleRefresh}
          disabled={apiLoading}
          className="inline-flex items-center gap-2 rounded-xl border border-[#cbd4bc] bg-white px-4 py-2 text-xs font-semibold text-[#0F1F0D] hover:bg-[#f1f3ec] disabled:opacity-60 cursor-pointer shrink-0"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${apiLoading ? "animate-spin" : ""}`} />
          <span>Refresh Connection</span>
        </button>
      </div>

      {/* Backend Connectivity Card */}
      <div className="mt-6 rounded-2xl border border-[#dce2d0] bg-white p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#edf4e2] text-[#0F260C]">
              <Server className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-[#0F1F0D]">
                FastAPI Inference Backend
              </h2>
              <p className="text-xs text-[#5E6A5A]">
                Endpoint base URL:{" "}
                <code className="rounded bg-[#f1f3ec] px-1.5 py-0.5 text-[#0F1F0D]">
                  {api.baseUrl}
                </code>
              </p>
            </div>
          </div>

          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
              isOnline
                ? "bg-[#e5f2d6] text-[#0F260C]"
                : "bg-red-50 text-red-700"
            }`}
          >
            {isOnline ? (
              <CheckCircle2 className="h-3.5 w-3.5" />
            ) : (
              <XCircle className="h-3.5 w-3.5" />
            )}
            <span>{isOnline ? "Online" : "Offline"}</span>
          </span>
        </div>

        {apiError && (
          <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
            {apiError}
          </p>
        )}
      </div>

      {/* Loaded Model Artifact Metadata */}
      <div className="mt-6 rounded-2xl border border-[#dce2d0] bg-white p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F260C] text-[#9FE03A]">
            <Cpu className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-[#0F1F0D]">
              Loaded ML Model Artifact
            </h2>
            <p className="text-xs text-[#5E6A5A]">
              Live metadata reported by <code>GET /api/model-info</code>
            </p>
          </div>
        </div>

        {modelInfo ? (
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 text-xs">
            <div className="rounded-xl border border-[#eaede6] bg-[#f6f7f1] p-4">
              <span className="text-[#5E6A5A]">Model Name</span>
              <p className="mt-1 font-semibold text-[#0F1F0D]">
                {modelInfo.model_name}
              </p>
            </div>
            <div className="rounded-xl border border-[#eaede6] bg-[#f6f7f1] p-4">
              <span className="text-[#5E6A5A]">Estimator Class</span>
              <p className="mt-1 font-semibold text-[#0F1F0D]">
                {modelInfo.model_type}
              </p>
            </div>
            <div className="rounded-xl border border-[#eaede6] bg-[#f6f7f1] p-4">
              <span className="text-[#5E6A5A]">Artifact Format</span>
              <p className="mt-1 font-semibold text-[#0F1F0D]">
                {modelInfo.artifact_format}
              </p>
            </div>
            <div className="rounded-xl border border-[#eaede6] bg-[#f6f7f1] p-4">
              <span className="text-[#5E6A5A]">Crop Classes</span>
              <p className="mt-1 font-semibold text-[#0F1F0D]">
                {modelInfo.num_classes} classes
              </p>
            </div>
            <div className="rounded-xl border border-[#eaede6] bg-[#f6f7f1] p-4">
              <span className="text-[#5E6A5A]">Probability Support</span>
              <p className="mt-1 font-semibold text-[#0F1F0D]">
                {modelInfo.supports_probability
                  ? "Yes (predict_proba)"
                  : "No"}
              </p>
            </div>
            <div className="rounded-xl border border-[#eaede6] bg-[#f6f7f1] p-4">
              <span className="text-[#5E6A5A]">Label Encoder</span>
              <p className="mt-1 font-semibold text-[#0F1F0D]">
                {modelInfo.has_label_encoder ? "Bundled" : "String labels on model"}
              </p>
            </div>
            <div className="rounded-xl border border-[#eaede6] bg-[#f6f7f1] p-4 sm:col-span-2 lg:col-span-3">
              <span className="text-[#5E6A5A]">Feature Order</span>
              <p className="mt-1 font-medium text-[#0F1F0D]">
                {modelInfo.feature_columns.join(" → ")}
              </p>
            </div>
          </div>
        ) : (
          <p className="mt-4 text-xs text-[#5E6A5A]">
            Start the FastAPI backend to inspect live model metadata.
          </p>
        )}
      </div>

      {/* Local Data Management */}
      <div className="mt-6 rounded-2xl border border-[#dce2d0] bg-white p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#edf4e2] text-[#0F260C]">
              <Database className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-[#0F1F0D]">
                Local Workspace Storage
              </h2>
              <p className="text-xs text-[#5E6A5A]">
                {history.length} saved recommendation{history.length === 1 ? "" : "s"} stored in this browser.
              </p>
            </div>
          </div>
          <button
            type="button"
            disabled={history.length === 0}
            onClick={() => {
              clearHistory();
              notify("info", "History cleared", "Removed all locally saved predictions.");
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-white px-4 py-2 text-xs font-semibold text-red-700 hover:bg-red-50 disabled:opacity-40 cursor-pointer shrink-0"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Clear Saved History</span>
          </button>
        </div>
      </div>
    </AppShell>
  );
}
