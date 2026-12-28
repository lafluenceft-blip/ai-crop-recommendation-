"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  BookmarkCheck,
  FileDown,
  FlaskConical,
  Info,
  RotateCcw,
  Sprout,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  XAxis,
  YAxis,
} from "recharts";
import { AppShell } from "@/components/AppShell";
import { CropVisual } from "@/components/CropVisual";
import { useApp } from "@/context/AppContext";
import { SOIL_FEATURES, formatCropName, getCropMeta } from "@/lib/constants";

export default function ResultsPage() {
  const { latestResult, history, saveRecommendation, notify } = useApp();

  const result = latestResult ?? history[0] ?? null;

  if (!result) {
    return (
      <AppShell>
        <div className="mx-auto max-w-lg rounded-2xl border border-dashed border-[#cbd4bc] bg-white p-10 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#edf4e2] text-[#0F260C]">
            <Sprout className="h-6 w-6" />
          </div>
          <h1 className="mt-4 text-xl font-semibold text-[#0F1F0D]">
            No Recommendation Result Yet
          </h1>
          <p className="mt-2 text-sm text-[#5E6A5A]">
            Submit your seven soil and environmental readings to generate a real machine learning crop recommendation.
          </p>
          <Link
            href="/recommend"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#0F260C] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#173613] transition-colors"
          >
            <span>Analyse My Soil</span>
          </Link>
        </div>
      </AppShell>
    );
  }

  const isSaved = history.some((h) => h.predicted_at === result.predicted_at);
  const topPred = result.top_recommendations[0];
  const primaryConfidence = topPred?.confidence;
  const cropMeta = getCropMeta(result.recommended_crop);

  const chartData = result.top_recommendations.map((item) => ({
    crop: formatCropName(item.crop),
    confidencePct:
      item.confidence !== null && item.confidence !== undefined
        ? Number((item.confidence * 100).toFixed(2))
        : 0,
    rank: item.rank,
  }));

  const handleSave = () => {
    saveRecommendation(result);
    notify(
      "success",
      isSaved ? "Already saved" : "Recommendation saved",
      `${formatCropName(result.recommended_crop)} is stored in your Recommendation History.`
    );
  };

  return (
    <AppShell>
      {/* Header + Actions */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#5E9E26]">
            AI Recommendation Results
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-[#0F1F0D] sm:text-3xl">
            Model Prediction Summary
          </h1>
          <p className="mt-1 text-xs text-[#5E6A5A]">
            Predicted on {new Date(result.predicted_at).toLocaleString()} · Model:{" "}
            <span className="font-medium text-[#0F1F0D]">{result.model_name}</span>
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#cbd4bc] bg-white px-4 py-2 text-xs font-semibold text-[#0F1F0D] hover:bg-[#f1f3ec] transition-colors cursor-pointer"
          >
            <BookmarkCheck className="h-4 w-4 text-[#5E9E26]" />
            <span>{isSaved ? "Saved in History" : "Save Recommendation"}</span>
          </button>
          <Link
            href="/reports"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#cbd4bc] bg-white px-4 py-2 text-xs font-semibold text-[#0F1F0D] hover:bg-[#f1f3ec] transition-colors"
          >
            <FileDown className="h-4 w-4 text-[#0F260C]" />
            <span>Download Report</span>
          </Link>
          <Link
            href="/recommend"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F260C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#173613] transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#9FE03A]" />
            <span>Analyse Again</span>
          </Link>
        </div>
      </div>

      {/* Primary Recommendation + Confidence Chart */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-5 rounded-2xl border border-[#dce2d0] bg-white p-6"
        >
          <CropVisual crop={result.recommended_crop} size="lg" />

          <div className="mt-5">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#5E9E26]">
              Primary Recommended Crop
            </span>
            <h2 className="mt-1 text-3xl font-semibold tracking-tight text-[#0F1F0D]">
              {formatCropName(result.recommended_crop)}
            </h2>
            <p className="mt-1 text-xs text-[#5E6A5A]">
              {cropMeta.category} · Raw class label:{" "}
              <code className="rounded bg-[#f1f3ec] px-1.5 py-0.5 text-[11px] text-[#0F1F0D]">
                {result.recommended_crop}
              </code>
            </p>
          </div>

          <div className="mt-5 rounded-xl border border-[#dce2d0] bg-[#f6f7f1] p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#5c665d]">
                Model Confidence Score
              </span>
              {result.supports_probability &&
              primaryConfidence !== null &&
              primaryConfidence !== undefined ? (
                <span className="text-lg font-semibold text-[#0F260C]">
                  {(primaryConfidence * 100).toFixed(1)}%
                </span>
              ) : (
                <span className="text-xs font-medium text-amber-700">
                  Unavailable
                </span>
              )}
            </div>

            {result.supports_probability &&
            primaryConfidence !== null &&
            primaryConfidence !== undefined ? (
              <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-[#dce2d0]">
                <div
                  className="h-full rounded-full bg-[#0F260C] transition-all duration-700"
                  style={{ width: `${Math.min(100, primaryConfidence * 100)}%` }}
                />
              </div>
            ) : (
              <p className="mt-1.5 text-xs text-[#5E6A5A]">
                The loaded model does not expose probability estimates (predict_proba).
              </p>
            )}
          </div>
        </motion.div>

        {/* Top 5 Predictions & Chart */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
          className="lg:col-span-7 rounded-2xl border border-[#dce2d0] bg-white p-6"
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="text-lg font-semibold text-[#0F1F0D]">
                Top {result.top_recommendations.length} Predicted Crops
              </h2>
              <p className="text-xs text-[#5E6A5A]">
                {result.supports_probability
                  ? "Ranked by classifier probability estimate (predict_proba)"
                  : "Probability estimates unavailable for this model"}
              </p>
            </div>
            <Link
              href="/soil-analysis"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#0F260C] hover:underline shrink-0"
            >
              <FlaskConical className="h-3.5 w-3.5" />
              <span>Soil Breakdown</span>
            </Link>
          </div>

          {result.supports_probability && chartData.length > 1 ? (
            <div className="mt-5 h-60 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={chartData}
                  layout="vertical"
                  margin={{ top: 4, right: 24, left: 20, bottom: 4 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#edf0e8" horizontal={false} />
                  <XAxis
                    type="number"
                    domain={[0, 100]}
                    tickFormatter={(v) => `${v}%`}
                    tick={{ fontSize: 11, fill: "#5E6A5A" }}
                    axisLine={{ stroke: "#dce2d0" }}
                    tickLine={false}
                  />
                  <YAxis
                    type="category"
                    dataKey="crop"
                    width={96}
                    tick={{ fontSize: 12, fill: "#0F1F0D", fontWeight: 500 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <RechartsTooltip
                    formatter={(value: number) => [`${value.toFixed(2)}%`, "Model confidence"]}
                    contentStyle={{
                      backgroundColor: "#ffffff",
                      borderColor: "#dce2d0",
                      borderRadius: "10px",
                      fontSize: "12px",
                    }}
                  />
                  <Bar dataKey="confidencePct" radius={[0, 6, 6, 0]} maxBarSize={28}>
                    {chartData.map((_, index) => (
                      <Cell
                        key={`bar-${index}`}
                        fill={
                          index === 0
                            ? "#0F260C"
                            : index === 1
                            ? "#5E9E26"
                            : index === 2
                            ? "#6FA85B"
                            : "#9FE03A"
                        }
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : !result.supports_probability ? (
            <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900">
              <div className="flex items-start gap-2">
                <Info className="h-4 w-4 shrink-0 mt-0.5 text-amber-700" />
                <p>
                  Confidence scores are unavailable because the loaded model does not support{" "}
                  <code>predict_proba</code>. Only the primary predicted class is returned.
                </p>
              </div>
            </div>
          ) : null}

          {/* Ranked Table */}
          <div className="mt-5 overflow-hidden rounded-xl border border-[#eaede6]">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#f6f7f1] text-[#5E6A5A]">
                <tr>
                  <th className="px-3.5 py-2.5 font-semibold">Rank</th>
                  <th className="px-3.5 py-2.5 font-semibold">Crop</th>
                  <th className="px-3.5 py-2.5 font-semibold text-right">
                    Model Confidence
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#edf0e8] bg-white">
                {result.top_recommendations.map((item) => (
                  <tr key={item.crop}>
                    <td className="px-3.5 py-2.5 font-medium text-[#5E6A5A]">
                      #{item.rank}
                    </td>
                    <td className="px-3.5 py-2.5 font-semibold text-[#0F1F0D]">
                      {formatCropName(item.crop)}
                    </td>
                    <td className="px-3.5 py-2.5 text-right font-semibold text-[#0F260C]">
                      {item.confidence !== null && item.confidence !== undefined
                        ? `${(item.confidence * 100).toFixed(2)}%`
                        : "Unavailable"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>

      {/* Submitted Soil Parameters */}
      <div className="mt-6 rounded-2xl border border-[#dce2d0] bg-white p-6">
        <h2 className="text-lg font-semibold text-[#0F1F0D]">
          Submitted Soil &amp; Environmental Parameters
        </h2>
        <p className="mt-0.5 text-xs text-[#5E6A5A]">
          Exact values sent to the FastAPI inference endpoint in feature order:{" "}
          {result.feature_columns.join(", ")}
        </p>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {SOIL_FEATURES.map((feature) => (
            <div
              key={feature.key}
              className="rounded-xl border border-[#eaede6] bg-[#f6f7f1] p-3.5"
            >
              <p className="text-[11px] font-medium text-[#5E6A5A] truncate">
                {feature.shortLabel}
              </p>
              <p className="mt-1 text-lg font-semibold text-[#0F1F0D]">
                {result.input_parameters[feature.key]}
              </p>
              <p className="text-[10px] text-[#5E6A5A]">{feature.unit}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Important Disclaimer */}
      <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 p-4 text-xs leading-relaxed text-amber-950">
        <AlertTriangle className="h-4.5 w-4.5 shrink-0 text-amber-700 mt-0.5" />
        <div>
          <p className="font-semibold">Important Agricultural &amp; Model Disclaimer</p>
          <p className="mt-1 text-amber-900/90">
            Model confidence reflects the trained classifier&apos;s probability estimate for the provided inputs and is{" "}
            <strong>not</strong> a guarantee of crop yield or cultivation success. Always verify planting choices against local soil testing, climate patterns, water availability, and agronomic advice.
          </p>
        </div>
      </div>
    </AppShell>
  );
}
