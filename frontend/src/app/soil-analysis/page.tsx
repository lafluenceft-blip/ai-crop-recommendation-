"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { BookOpen, FlaskConical, Info, Sprout } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  XAxis,
  YAxis,
} from "recharts";
import { AppShell } from "@/components/AppShell";
import { useApp } from "@/context/AppContext";
import { SOIL_FEATURES } from "@/lib/constants";

export default function SoilAnalysisPage() {
  const { latestResult, history } = useApp();
  const active = latestResult ?? history[0] ?? null;

  const radarData = useMemo(() => {
    return SOIL_FEATURES.map((f) => {
      const value = active ? active.input_parameters[f.key] : f.datasetRange.mean;
      const span = f.datasetRange.max - f.datasetRange.min || 1;
      const normalized = Math.min(
        100,
        Math.max(0, ((value - f.datasetRange.min) / span) * 100)
      );
      const meanNorm = Math.min(
        100,
        Math.max(0, ((f.datasetRange.mean - f.datasetRange.min) / span) * 100)
      );
      return {
        parameter: f.shortLabel,
        submitted: Number(normalized.toFixed(1)),
        datasetMean: Number(meanNorm.toFixed(1)),
        rawValue: value,
        unit: f.unit,
      };
    });
  }, [active]);

  const npkBarData = useMemo(() => {
    return SOIL_FEATURES.filter((f) => ["N", "P", "K"].includes(f.key)).map(
      (f) => ({
        name: f.shortLabel,
        value: active ? active.input_parameters[f.key] : 0,
        datasetMean: Number(f.datasetRange.mean.toFixed(1)),
      })
    );
  }, [active]);

  return (
    <AppShell>
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#5E9E26]">
            Soil Analytics
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-[#0F1F0D] sm:text-3xl">
            Soil &amp; Environmental Analysis
          </h1>
          <p className="mt-1 text-sm text-[#5E6A5A]">
            Explore all seven soil and climate parameters alongside educational explanations and descriptive dataset reference ranges.
          </p>
        </div>

        <Link
          href="/recommend"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F260C] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#173613] transition-colors shrink-0"
        >
          <Sprout className="h-4 w-4 text-[#9FE03A]" />
          <span>{active ? "Update Soil Readings" : "Enter Soil Readings"}</span>
        </Link>
      </div>

      {/* Distinction banner */}
      <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-[#dce6d8] bg-[#edf4e2]/60 p-4 text-xs leading-relaxed text-[#425245]">
        <Info className="h-4 w-4 shrink-0 text-[#0F260C] mt-0.5" />
        <p>
          <strong className="font-semibold text-[#0F1F0D]">
            Educational Reference Note:
          </strong>{" "}
          Reference min, max, and mean bars below reflect descriptive statistics from the bundled{" "}
          <code>Crop_recommendation.csv</code> training dataset (2,200 rows). They are{" "}
          <strong>not</strong> universal agronomic soil-health standards or ideal nutrient classifications.
        </p>
      </div>

      {!active && (
        <div className="mt-5 flex flex-col items-start justify-between gap-3 rounded-2xl border border-dashed border-[#cbd4bc] bg-white p-5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <FlaskConical className="h-5 w-5 text-[#5E6A5A]" />
            <div>
              <p className="text-sm font-semibold text-[#0F1F0D]">
                No soil sample submitted yet
              </p>
              <p className="text-xs text-[#5E6A5A]">
                The radar chart currently shows the dataset mean baseline only. Submit a prediction to inspect your actual measurements.
              </p>
            </div>
          </div>
          <Link
            href="/recommend"
            className="text-xs font-semibold text-[#0F260C] hover:underline shrink-0"
          >
            Run Soil Analysis →
          </Link>
        </div>
      )}

      {/* Charts Grid */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Radar Chart */}
        <div className="lg:col-span-6 rounded-2xl border border-[#dce2d0] bg-white p-6">
          <h2 className="text-lg font-semibold text-[#0F1F0D]">
            Relative Parameter Profile
          </h2>
          <p className="text-xs text-[#5E6A5A]">
            Normalized (0–100%) against dataset min–max range
          </p>
          <div className="mt-4 h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData} outerRadius="72%">
                <PolarGrid stroke="#dce2d0" />
                <PolarAngleAxis
                  dataKey="parameter"
                  tick={{ fontSize: 11, fill: "#4a564c" }}
                />
                <PolarRadiusAxis
                  angle={30}
                  domain={[0, 100]}
                  tick={{ fontSize: 9, fill: "#9aa59d" }}
                />
                <Radar
                  name="Dataset Mean"
                  dataKey="datasetMean"
                  stroke="#9db5a3"
                  fill="#9db5a3"
                  fillOpacity={0.2}
                />
                {active && (
                  <Radar
                    name="Submitted Sample"
                    dataKey="submitted"
                    stroke="#0F260C"
                    fill="#5E9E26"
                    fillOpacity={0.3}
                  />
                )}
                <RechartsTooltip
                  contentStyle={{
                    backgroundColor: "#ffffff",
                    borderColor: "#dce2d0",
                    borderRadius: "10px",
                    fontSize: "12px",
                  }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 flex items-center justify-center gap-5 text-xs text-[#5c665d]">
            {active && (
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#0F260C]" />
                Submitted Sample
              </span>
            )}
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#9db5a3]" />
              Dataset Mean Baseline
            </span>
          </div>
        </div>

        {/* NPK Bar Comparison */}
        <div className="lg:col-span-6 rounded-2xl border border-[#dce2d0] bg-white p-6">
          <h2 className="text-lg font-semibold text-[#0F1F0D]">
            Macronutrient Comparison (N · P · K)
          </h2>
          <p className="text-xs text-[#5E6A5A]">
            Submitted kg/ha values versus dataset descriptive mean
          </p>
          <div className="mt-4 h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={npkBarData}
                margin={{ top: 12, right: 16, left: -12, bottom: 4 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#edf0e8" vertical={false} />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 12, fill: "#0F1F0D" }}
                  axisLine={{ stroke: "#dce2d0" }}
                  tickLine={false}
                />
                <YAxis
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
                <Bar
                  name="Dataset Mean"
                  dataKey="datasetMean"
                  fill="#c9d6cb"
                  radius={[6, 6, 0, 0]}
                  maxBarSize={42}
                />
                {active && (
                  <Bar
                    name="Submitted Value"
                    dataKey="value"
                    fill="#0F260C"
                    radius={[6, 6, 0, 0]}
                    maxBarSize={42}
                  />
                )}
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 flex items-center justify-center gap-5 text-xs text-[#5c665d]">
            {active && (
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#0F260C]" />
                Submitted Value
              </span>
            )}
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#c9d6cb]" />
              Dataset Mean
            </span>
          </div>
        </div>
      </div>

      {/* Parameter Cards with Progress Indicators & Educational Notes */}
      <div className="mt-6">
        <div className="flex items-center gap-2 mb-4">
          <BookOpen className="h-4.5 w-4.5 text-[#5E9E26]" />
          <h2 className="text-lg font-semibold text-[#0F1F0D]">
            Parameter Breakdown &amp; Educational Guide
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {SOIL_FEATURES.map((f) => {
            const val = active ? active.input_parameters[f.key] : null;
            const span = f.datasetRange.max - f.datasetRange.min || 1;
            const pct =
              val !== null
                ? Math.min(100, Math.max(3, ((val - f.datasetRange.min) / span) * 100))
                : 0;

            return (
              <div
                key={f.key}
                className="rounded-2xl border border-[#dce2d0] bg-white p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold text-[#0F1F0D]">
                      {f.label}
                    </h3>
                    <span className="rounded-md bg-[#f1f3ec] px-2 py-0.5 text-[11px] font-medium text-[#5c665d]">
                      {f.unit}
                    </span>
                  </div>

                  <div className="mt-3 flex items-baseline justify-between">
                    <span className="text-2xl font-semibold text-[#0F1F0D]">
                      {val !== null ? val : "—"}
                    </span>
                    <span className="text-[11px] text-[#5E6A5A]">
                      Dataset mean: {f.datasetRange.mean}
                    </span>
                  </div>

                  <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#e8ece2]">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${pct}%`, backgroundColor: f.color }}
                    />
                  </div>
                  <div className="mt-1.5 flex justify-between text-[10px] text-[#5E6A5A]">
                    <span>Min: {f.datasetRange.min}</span>
                    <span>Max: {f.datasetRange.max}</span>
                  </div>
                </div>

                <p className="mt-4 border-t border-[#edf0e8] pt-3 text-xs leading-relaxed text-[#5c665d]">
                  {f.educationalNote}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}
