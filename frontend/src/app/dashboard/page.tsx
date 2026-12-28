"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  FlaskConical,
  History,
  Layers,
  Sparkles,
  Sprout,
  TrendingUp,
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
import { SOIL_FEATURES, formatCropName } from "@/lib/constants";

export default function DashboardPage() {
  const { history, latestResult, modelInfo, health, apiError } = useApp();

  const isOnline = health?.status === "ok" && health?.model_loaded;
  const activeResult = latestResult ?? history[0] ?? null;

  const cropDistribution = useMemo(() => {
    const counts = new Map<string, number>();
    history.forEach((item) => {
      const key = item.recommended_crop;
      counts.set(key, (counts.get(key) ?? 0) + 1);
    });
    return Array.from(counts.entries())
      .map(([crop, count]) => ({ crop: formatCropName(crop), count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);
  }, [history]);

  const nutrientOverview = useMemo(() => {
    if (!activeResult) return [];
    return SOIL_FEATURES.filter((f) => ["N", "P", "K", "ph"].includes(f.key)).map(
      (f) => ({
        key: f.key,
        label: f.shortLabel,
        value: activeResult.input_parameters[f.key],
        unit: f.unit,
        mean: f.datasetRange.mean,
        color: f.color,
        ratio: Math.min(
          100,
          Math.max(
            4,
            ((activeResult.input_parameters[f.key] - f.datasetRange.min) /
              (f.datasetRange.max - f.datasetRange.min)) *
              100
          )
        ),
      })
    );
  }, [activeResult]);

  return (
    <AppShell>
      {/* Welcome header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#5E9E26]">
            Overview
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-[#0F1F0D] sm:text-3xl">
            Welcome to AgriMind AI
          </h1>
          <p className="mt-1 text-sm text-[#5E6A5A]">
            Monitor your crop recommendations, review soil profiles, and inspect live model status.
          </p>
        </div>
        <Link
          href="/recommend"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F260C] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#173613] transition-colors shrink-0"
        >
          <Sprout className="h-4 w-4 text-[#9FE03A]" />
          <span>New Soil Analysis</span>
        </Link>
      </div>

      {/* Offline API notice (honest status) */}
      {apiError && !isOnline && (
        <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50/80 p-4 text-sm text-amber-900">
          <p className="font-semibold">Backend ML server not connected</p>
          <p className="mt-1 text-xs leading-relaxed text-amber-800">{apiError}</p>
        </div>
      )}

      {/* KPI Metrics Grid */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-[#dce2d0] bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#5E6A5A]">
              Total Recommendations
            </span>
            <History className="h-4 w-4 text-[#5E9E26]" />
          </div>
          <p className="mt-3 text-3xl font-semibold text-[#0F1F0D]">
            {history.length}
          </p>
          <p className="mt-1 text-xs text-[#5E6A5A]">
            {history.length === 0 ? "No saved predictions yet" : "Saved locally"}
          </p>
        </div>

        <div className="rounded-2xl border border-[#dce2d0] bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#5E6A5A]">
              Latest Recommended Crop
            </span>
            <Sprout className="h-4 w-4 text-[#0F260C]" />
          </div>
          <p className="mt-3 text-2xl font-semibold text-[#0F1F0D] truncate">
            {activeResult
              ? formatCropName(activeResult.recommended_crop)
              : "—"}
          </p>
          <p className="mt-1 text-xs text-[#5E6A5A]">
            {activeResult
              ? activeResult.model_name
              : "Run an analysis to predict"}
          </p>
        </div>

        <div className="rounded-2xl border border-[#dce2d0] bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#5E6A5A]">
              Available Crop Classes
            </span>
            <Layers className="h-4 w-4 text-[#5E9E26]" />
          </div>
          <p className="mt-3 text-3xl font-semibold text-[#0F1F0D]">
            {modelInfo ? modelInfo.num_classes : "—"}
          </p>
          <p className="mt-1 text-xs text-[#5E6A5A]">
            {modelInfo
              ? `Loaded from trained artifact`
              : "Awaiting backend connection"}
          </p>
        </div>

        <div className="rounded-2xl border border-[#dce2d0] bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#5E6A5A]">
              Latest Prediction Date
            </span>
            <CalendarClock className="h-4 w-4 text-[#5E9E26]" />
          </div>
          <p className="mt-3 text-xl font-semibold text-[#0F1F0D]">
            {activeResult
              ? new Date(activeResult.predicted_at).toLocaleDateString(undefined, {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })
              : "—"}
          </p>
          <p className="mt-1 text-xs text-[#5E6A5A]">
            {activeResult
              ? new Date(activeResult.predicted_at).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })
              : "No prediction recorded"}
          </p>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Quick Crop Recommendation Card */}
        <div className="lg:col-span-5 rounded-2xl border border-[#dce2d0] bg-white p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#edf4e2] px-2.5 py-1 text-[11px] font-semibold text-[#0F260C]">
                <Sparkles className="h-3.5 w-3.5 text-[#5E9E26]" />
                Quick Action
              </span>
              <span className="text-[11px] text-[#5E6A5A]">7 inputs</span>
            </div>
            <h2 className="mt-4 text-xl font-semibold text-[#0F1F0D]">
              Quick Crop Recommendation
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5c665d]">
              Enter your field&apos;s N, P, K, temperature, humidity, soil pH, and rainfall to receive real-time predictions from the trained model.
            </p>
          </div>

          <div className="mt-6 space-y-3">
            <div className="flex items-center gap-2 text-xs text-[#5c665d]">
              <CheckCircle2 className="h-4 w-4 text-[#5E9E26]" />
              <span>Exact feature order validation</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-[#5c665d]">
              <CheckCircle2 className="h-4 w-4 text-[#5E9E26]" />
              <span>Top 5 ranked classes &amp; confidence scores</span>
            </div>
            <Link
              href="/recommend"
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F260C] px-4 py-3 text-sm font-semibold text-white hover:bg-[#173613] transition-colors"
            >
              <span>Analyse My Soil</span>
              <ArrowRight className="h-4 w-4 text-[#9FE03A]" />
            </Link>
          </div>
        </div>

        {/* Soil Nutrient Overview */}
        <div className="lg:col-span-7 rounded-2xl border border-[#dce2d0] bg-white p-6">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-semibold text-[#0F1F0D]">
                Soil Nutrient Overview
              </h2>
              <p className="text-xs text-[#5E6A5A]">
                {activeResult
                  ? "Based on your latest submitted soil measurement (scaled to dataset min–max range)"
                  : "Submit a soil profile to visualize your actual nutrient values"}
              </p>
            </div>
            <Link
              href="/soil-analysis"
              className="text-xs font-medium text-[#0F260C] hover:underline shrink-0"
            >
              Full Analysis
            </Link>
          </div>

          {activeResult ? (
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {nutrientOverview.map((item) => (
                <div
                  key={item.key}
                  className="rounded-xl border border-[#eaede6] bg-[#f6f7f1] p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-[#5c665d]">
                      {item.label}
                    </span>
                    <span className="text-sm font-semibold text-[#0F1F0D]">
                      {item.value} {item.unit === "pH" ? "" : item.unit}
                    </span>
                  </div>
                  <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#e3e7dd]">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${item.ratio}%`,
                        backgroundColor: item.color,
                      }}
                    />
                  </div>
                  <p className="mt-2 text-[11px] text-[#5E6A5A]">
                    Dataset mean: {item.mean} {item.unit === "pH" ? "pH" : item.unit}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-5 flex flex-col items-center justify-center rounded-xl border border-dashed border-[#cbd4bc] bg-[#f6f7f1] px-6 py-10 text-center">
              <FlaskConical className="h-8 w-8 text-[#5E6A5A]" />
              <p className="mt-3 text-sm font-medium text-[#0F1F0D]">
                No soil measurements yet
              </p>
              <p className="mt-1 max-w-xs text-xs text-[#5E6A5A]">
                Run your first crop recommendation to populate your actual soil nutrient indicators here.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Row: Crop Distribution + Recent History + AI Insights */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Crop Distribution Visualization */}
        <div className="lg:col-span-5 rounded-2xl border border-[#dce2d0] bg-white p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-[#0F1F0D]">
                Crop Distribution
              </h2>
              <p className="text-xs text-[#5E6A5A]">
                Counts across your saved predictions
              </p>
            </div>
            <TrendingUp className="h-4 w-4 text-[#5E9E26]" />
          </div>

          {cropDistribution.length > 0 ? (
            <div className="mt-5 h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={cropDistribution}
                  margin={{ top: 8, right: 8, left: -20, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#edf0e8" vertical={false} />
                  <XAxis
                    dataKey="crop"
                    tick={{ fontSize: 11, fill: "#5c665d" }}
                    axisLine={{ stroke: "#dce2d0" }}
                    tickLine={false}
                  />
                  <YAxis
                    allowDecimals={false}
                    tick={{ fontSize: 11, fill: "#5E6A5A" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <RechartsTooltip
                    contentStyle={{
                      backgroundColor: "#ffffff",
                      borderColor: "#dce2d0",
                      borderRadius: "10px",
                      fontSize: "12px",
                    }}
                  />
                  <Bar dataKey="count" radius={[6, 6, 0, 0]} maxBarSize={42}>
                    {cropDistribution.map((_, idx) => (
                      <Cell
                        key={`cell-${idx}`}
                        fill={idx === 0 ? "#0F260C" : idx === 1 ? "#5E9E26" : "#6FA85B"}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="mt-5 flex h-56 flex-col items-center justify-center rounded-xl border border-dashed border-[#cbd4bc] bg-[#f6f7f1] px-4 text-center">
              <p className="text-sm font-medium text-[#0F1F0D]">
                Empty state — no history yet
              </p>
              <p className="mt-1 max-w-xs text-xs text-[#5E6A5A]">
                Saved recommendations will appear here as a crop frequency chart.
              </p>
            </div>
          )}
        </div>

        {/* Recent Recommendation History */}
        <div className="lg:col-span-7 rounded-2xl border border-[#dce2d0] bg-white p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-[#0F1F0D]">
                Recent Recommendation History
              </h2>
              <p className="text-xs text-[#5E6A5A]">
                Latest saved outputs from your trained model
              </p>
            </div>
            <Link
              href="/history"
              className="text-xs font-medium text-[#0F260C] hover:underline"
            >
              View All
            </Link>
          </div>

          {history.length > 0 ? (
            <div className="mt-4 divide-y divide-[#edf0e8]">
              {history.slice(0, 4).map((item) => {
                const topConf = item.top_recommendations[0]?.confidence;
                return (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 py-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <CropVisual crop={item.recommended_crop} size="sm" />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#0F1F0D] truncate">
                          {formatCropName(item.recommended_crop)}
                        </p>
                        <p className="text-xs text-[#5E6A5A] truncate">
                          N {item.input_parameters.N} · P {item.input_parameters.P} · K{" "}
                          {item.input_parameters.K} · pH {item.input_parameters.ph}
                        </p>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-xs font-semibold text-[#0F260C]">
                        {topConf !== null && topConf !== undefined
                          ? `${(topConf * 100).toFixed(1)}%`
                          : "No proba"}
                      </p>
                      <p className="text-[11px] text-[#5E6A5A]">
                        {new Date(item.predicted_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="mt-4 flex flex-col items-center justify-center rounded-xl border border-dashed border-[#cbd4bc] bg-[#f6f7f1] px-6 py-10 text-center">
              <History className="h-7 w-7 text-[#5E6A5A]" />
              <p className="mt-2.5 text-sm font-medium text-[#0F1F0D]">
                No saved recommendations
              </p>
              <p className="mt-1 text-xs text-[#5E6A5A]">
                Predict and save your first crop recommendation to build your history.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* AI Insights Info Strip */}
      <div className="mt-6 rounded-2xl border border-[#dce6d8] bg-[#edf4e2]/60 p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0F260C] text-[#9FE03A]">
              <Sparkles className="h-4.5 w-4.5" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-[#0F1F0D]">
                AI Decision-Support Note
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#4c5a4f] max-w-3xl">
                {modelInfo
                  ? `Connected to ${modelInfo.model_name} (${modelInfo.model_type}) supporting ${modelInfo.num_classes} classes across features: ${modelInfo.feature_columns.join(", ")}. `
                  : "Once connected to the FastAPI backend, AgriMind AI executes predictions directly using your trained model artifact. "}
                Model confidence scores represent classifier probability estimates, not guarantees of agricultural yield or cultivation success.
              </p>
            </div>
          </div>
          <Link
            href="/settings"
            className="text-xs font-semibold text-[#0F260C] hover:underline shrink-0 self-start sm:self-center"
          >
            Inspect Model Info
          </Link>
        </div>
      </div>
    </AppShell>
  );
}
