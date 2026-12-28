"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  Loader2,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { DatasetSelectorPanel } from "@/components/DatasetSelectorPanel";
import { Tooltip } from "@/components/Tooltip";
import { useApp } from "@/context/AppContext";
import { api, ApiError } from "@/lib/api";
import { SOIL_FEATURES, formatCropName } from "@/lib/constants";
import rawProfiles from "@/lib/cropProfiles.json";
import { DatasetRow, SoilInput } from "@/types";

const PROFILE_MAP = rawProfiles as Record<
  string,
  { crop: string; sensors: Record<keyof SoilInput, { mean: number }> }
>;

type FormValues = Record<keyof SoilInput, string>;
type FormErrors = Partial<Record<keyof SoilInput, string>>;

const INITIAL_VALUES: FormValues = {
  N: "",
  P: "",
  K: "",
  temperature: "",
  humidity: "",
  ph: "",
  rainfall: "",
};

function RecommendContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { setLatestResult, saveRecommendation, notify, modelInfo, health } =
    useApp();

  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [selectedRowId, setSelectedRowId] = useState<number | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    const cropParam = searchParams.get("crop")?.toLowerCase().trim();
    if (!cropParam) return;
    const profile = PROFILE_MAP[cropParam];
    if (!profile) return;
    setValues({
      N: String(profile.sensors.N.mean),
      P: String(profile.sensors.P.mean),
      K: String(profile.sensors.K.mean),
      temperature: String(profile.sensors.temperature.mean),
      humidity: String(profile.sensors.humidity.mean),
      ph: String(profile.sensors.ph.mean),
      rainfall: String(profile.sensors.rainfall.mean),
    });
    setSelectedRowId(null);
    setErrors({});
    setSubmitError(null);
    notify(
      "info",
      `${formatCropName(cropParam)} mean sensor values loaded`,
      `Auto-filled all 7 values from dataset averages. Click "Analyse My Soil" to run the ML model.`
    );
  }, [searchParams, notify]);

  const isOnline = health?.status === "ok" && health?.model_loaded;

  const validate = (): SoilInput | null => {
    const nextErrors: FormErrors = {};
    const parsed: Partial<SoilInput> = {};

    for (const feature of SOIL_FEATURES) {
      const raw = values[feature.key].trim();
      if (raw === "") {
        nextErrors[feature.key] = `Please enter ${feature.shortLabel}.`;
        continue;
      }
      const num = Number(raw);
      if (Number.isNaN(num) || !Number.isFinite(num)) {
        nextErrors[feature.key] = `Enter a valid number.`;
        continue;
      }
      if (num < feature.min || num > feature.max) {
        nextErrors[feature.key] = `Must be between ${feature.min} and ${feature.max} ${feature.unit}.`;
        continue;
      }
      parsed[feature.key] = num;
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return null;
    return parsed as SoilInput;
  };

  const handleChange = (key: keyof SoilInput, val: string) => {
    setValues((prev) => ({ ...prev, [key]: val }));
    setSelectedRowId(null);
    if (errors[key]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[key];
        return copy;
      });
    }
    if (submitError) setSubmitError(null);
  };

  const handleSelectDatasetRow = (row: DatasetRow) => {
    setValues({
      N: String(row.N),
      P: String(row.P),
      K: String(row.K),
      temperature: String(row.temperature),
      humidity: String(row.humidity),
      ph: String(row.ph),
      rainfall: String(row.rainfall),
    });
    setSelectedRowId(row.row_id);
    setErrors({});
    setSubmitError(null);
    notify(
      "info",
      `Dataset row #${row.row_id} selected`,
      `Auto-filled all 7 values from recorded "${formatCropName(row.label)}" row. Click "Analyse My Soil" to run the ML model.`
    );
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setSelectedRowId(null);
    setErrors({});
    setSubmitError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const payload = validate();
    if (!payload) {
      notify(
        "error",
        "Validation required",
        "Please fix the highlighted soil and environmental inputs."
      );
      return;
    }

    setSubmitting(true);
    try {
      const result = await api.recommend(payload);
      setLatestResult(result);
      saveRecommendation(result);
      notify(
        "success",
        "Soil analysis complete",
        `Model recommended: ${result.recommended_crop}`
      );
      router.push("/results");
    } catch (err) {
      const message =
        err instanceof ApiError
          ? err.detail
          : err instanceof Error
          ? err.message
          : "Prediction request failed.";
      setSubmitError(message);
      notify("error", "Prediction failed", message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AppShell>
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#5E9E26]">
            AI Crop Recommendation
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-[#0F1F0D] sm:text-3xl">
            Analyse Your Soil Profile
          </h1>
          <p className="mt-1 text-sm text-[#5E6A5A]">
            Enter all seven readings manually, or click any row in the{" "}
            <strong className="font-medium text-[#0F1F0D]">Trained Dataset</strong>{" "}
            panel on the right to auto-fill all values.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-xl border border-[#dce2d0] bg-white px-3.5 py-2 text-xs shrink-0">
          <span
            className={`h-2 w-2 rounded-full ${
              isOnline ? "bg-[#5E9E26]" : "bg-amber-500"
            }`}
          />
          <span className="font-medium text-[#0F1F0D]">
            {isOnline && modelInfo
              ? `${modelInfo.model_name} Ready`
              : "Backend Offline"}
          </span>
        </div>
      </div>

      {/* Submission error banner */}
      {submitError && (
        <div className="mt-5 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-900">
          <AlertCircle className="h-5 w-5 shrink-0 text-red-600 mt-0.5" />
          <div>
            <p className="font-semibold">Unable to complete prediction</p>
            <p className="mt-0.5 text-xs leading-relaxed text-red-800">
              {submitError}
            </p>
          </div>
        </div>
      )}

      {/* Two-Column Split: Form Left + Trained Dataset Selector Right */}
      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-12 items-start">
        {/* Left: 7-Parameter Soil Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="xl:col-span-8"
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {SOIL_FEATURES.map((feature, idx) => {
              const hasError = Boolean(errors[feature.key]);
              return (
                <motion.div
                  key={feature.key}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: idx * 0.03 }}
                  className={`rounded-2xl border bg-white p-5 transition-colors ${
                    hasError
                      ? "border-red-300 ring-1 ring-red-100"
                      : "border-[#dce2d0] focus-within:border-[#5E9E26]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <label
                          htmlFor={`field-${feature.key}`}
                          className="text-sm font-semibold text-[#0F1F0D]"
                        >
                          {feature.label}
                        </label>
                        <Tooltip content={feature.tooltip} />
                      </div>
                      <p className="mt-1 text-xs text-[#5E6A5A] leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-md bg-[#f1f3ec] px-2 py-0.5 text-[11px] font-medium text-[#5c665d]">
                      {feature.unit}
                    </span>
                  </div>

                  <div className="mt-4 relative">
                    <input
                      id={`field-${feature.key}`}
                      name={feature.key}
                      type="number"
                      step={feature.step}
                      min={feature.min}
                      max={feature.max}
                      value={values[feature.key]}
                      onChange={(e) => handleChange(feature.key, e.target.value)}
                      placeholder={feature.placeholder}
                      className={`w-full rounded-xl border px-3.5 py-2.5 text-sm font-medium text-[#0F1F0D] placeholder:text-[#9ca59e] focus:outline-none transition-colors ${
                        hasError
                          ? "border-red-300 bg-red-50/30"
                          : "border-[#cbd4bc] bg-[#f6f7f1] focus:bg-white focus:border-[#0F260C]"
                      }`}
                    />
                  </div>

                  <div className="mt-2 flex items-center justify-between text-[11px]">
                    {hasError ? (
                      <span className="font-medium text-red-600">
                        {errors[feature.key]}
                      </span>
                    ) : (
                      <span className="text-[#5E6A5A]">
                        Valid: {feature.min} – {feature.max} {feature.unit}
                      </span>
                    )}
                    <span className="text-[#9aa59d]">
                      Ref: {feature.datasetRange.min}–{feature.datasetRange.max}
                    </span>
                  </div>
                </motion.div>
              );
            })}

            {/* Action Card fills the 8th slot on 2-col grid */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#0F260C]/15 bg-[#0F260C] p-6 text-white">
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-medium text-[#9FE03A]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Real-Time Inference</span>
                </div>
                <h2 className="mt-4 text-xl font-semibold">
                  {selectedRowId
                    ? `Row #${selectedRowId} loaded`
                    : "Ready to predict?"}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-white/75">
                  Clicking below sends your seven parameters to the FastAPI backend, validates feature ordering, and runs your actual trained ML model.
                </p>
              </div>

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#9FE03A] px-5 py-3 text-sm font-semibold text-[#0F260C] hover:bg-[#b0ec4c] disabled:opacity-70 transition-colors cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Analysing Soil...</span>
                    </>
                  ) : (
                    <>
                      <span>Analyse My Soil</span>
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm font-medium text-white hover:bg-white/15 transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Clear</span>
                </button>
              </div>
            </div>
          </div>
        </form>

        {/* Right: Interactive Trained Dataset Selector */}
        <div className="xl:col-span-4">
          <DatasetSelectorPanel
            selectedRowId={selectedRowId}
            onSelectRow={handleSelectDatasetRow}
          />
        </div>
      </div>

      {/* Elegant loading overlay during prediction */}
      {submitting && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F260C]/20 backdrop-blur-[2px] p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-sm rounded-2xl border border-[#dce2d0] bg-white p-6 text-center shadow-2xl"
          >
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#edf4e2] text-[#0F260C]">
              <Loader2 className="h-6 w-6 animate-spin" />
            </div>
            <h3 className="mt-4 text-base font-semibold text-[#0F1F0D]">
              Running ML Soil Analysis
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#5E6A5A]">
              Sending your seven soil and climate measurements to the trained classifier and computing ranked predictions...
            </p>
          </motion.div>
        </div>
      )}
    </AppShell>
  );
}

export default function RecommendPage() {
  return (
    <Suspense
      fallback={
        <AppShell>
          <div className="py-20 text-center text-sm text-[#5E6A5A]">
            Loading recommendation workspace...
          </div>
        </AppShell>
      }
    >
      <RecommendContent />
    </Suspense>
  );
}
