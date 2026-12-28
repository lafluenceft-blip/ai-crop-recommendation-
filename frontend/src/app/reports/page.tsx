"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AlertTriangle, FileText, Printer, Sprout } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { BrandLogo } from "@/components/BrandLogo";
import { useApp } from "@/context/AppContext";
import { SOIL_FEATURES, formatCropName, getCropMeta } from "@/lib/constants";

export default function ReportsPage() {
  const { latestResult, history } = useApp();
  const [selectedId, setSelectedId] = useState<string>("latest");

  const active =
    selectedId === "latest"
      ? latestResult ?? history[0] ?? null
      : history.find((h) => h.id === selectedId) ?? latestResult ?? history[0] ?? null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <AppShell>
      {/* Controls (hidden in print) */}
      <div className="no-print flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#5E9E26]">
            Report Generation
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-[#0F1F0D] sm:text-3xl">
            Downloadable PDF Report
          </h1>
          <p className="mt-1 text-sm text-[#5E6A5A]">
            Print or save a clean, structured recommendation report as a PDF directly from your browser.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {history.length > 0 && (
            <select
              value={selectedId}
              onChange={(e) => setSelectedId(e.target.value)}
              aria-label="Choose recommendation for report"
              className="rounded-xl border border-[#cbd4bc] bg-white px-3 py-2.5 text-xs font-medium text-[#0F1F0D] focus:border-[#0F260C] focus:outline-none"
            >
              <option value="latest">Latest Recommendation</option>
              {history.map((item) => (
                <option key={item.id} value={item.id}>
                  {formatCropName(item.recommended_crop)} —{" "}
                  {new Date(item.predicted_at).toLocaleDateString()}
                </option>
              ))}
            </select>
          )}
          <button
            type="button"
            onClick={handlePrint}
            disabled={!active}
            className="inline-flex items-center gap-2 rounded-xl bg-[#0F260C] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#173613] disabled:opacity-50 transition-colors cursor-pointer"
          >
            <Printer className="h-4 w-4 text-[#9FE03A]" />
            <span>Print / Save as PDF</span>
          </button>
        </div>
      </div>

      {!active ? (
        <div className="no-print mt-8 rounded-2xl border border-dashed border-[#cbd4bc] bg-white p-12 text-center">
          <FileText className="mx-auto h-9 w-9 text-[#5E6A5A]" />
          <h2 className="mt-3 text-base font-semibold text-[#0F1F0D]">
            No prediction available to generate a report
          </h2>
          <p className="mt-1 text-xs text-[#5E6A5A]">
            Submit a soil analysis first, then return here to download your PDF report.
          </p>
          <Link
            href="/recommend"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#0F260C] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#173613]"
          >
            <Sprout className="h-4 w-4 text-[#9FE03A]" />
            <span>Analyse My Soil</span>
          </Link>
        </div>
      ) : (
        <div className="report-sheet mx-auto mt-6 max-w-4xl rounded-2xl border border-[#dce2d0] bg-white p-8 shadow-sm sm:p-10">
          {/* Report Header */}
          <div className="flex flex-col gap-4 border-b border-[#dce2d6] pb-6 sm:flex-row sm:items-center sm:justify-between">
            <BrandLogo />
            <div className="sm:text-right">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#5E9E26]">
                Crop Recommendation Report
              </p>
              <p className="mt-1 text-xs text-[#5c665d]">
                Generated: {new Date().toLocaleString()}
              </p>
              <p className="text-xs text-[#5E6A5A]">
                Prediction Time: {new Date(active.predicted_at).toLocaleString()}
              </p>
            </div>
          </div>

          {/* Primary Recommendation */}
          <div className="print-break-inside-avoid mt-6 rounded-2xl border border-[#d7e2d5] bg-[#f4f8f3] p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#5E9E26]">
                  Primary Recommended Crop
                </p>
                <h2 className="mt-1 text-3xl font-semibold text-[#0F260C]">
                  {formatCropName(active.recommended_crop)}
                </h2>
                <p className="mt-1 text-xs text-[#4f5d52]">
                  {getCropMeta(active.recommended_crop).category} ·{" "}
                  {getCropMeta(active.recommended_crop).seasonNote}
                </p>
              </div>
              <div className="sm:text-right">
                <p className="text-[11px] font-medium text-[#5c665d]">
                  Model Confidence Score
                </p>
                <p className="mt-0.5 text-3xl font-semibold text-[#0F1F0D]">
                  {active.supports_probability &&
                  active.top_recommendations[0]?.confidence !== null &&
                  active.top_recommendations[0]?.confidence !== undefined
                    ? `${(active.top_recommendations[0].confidence * 100).toFixed(1)}%`
                    : "Unavailable"}
                </p>
                <p className="text-[10px] text-[#5E6A5A]">
                  Classifier probability estimate
                </p>
              </div>
            </div>
          </div>

          {/* Soil & Environmental Parameters */}
          <div className="print-break-inside-avoid mt-8">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#0F1F0D]">
              1. Submitted Soil &amp; Environmental Parameters
            </h3>
            <div className="mt-3 overflow-hidden rounded-xl border border-[#dce2d0]">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#f6f7f1] text-[#5c665d]">
                  <tr>
                    <th className="px-4 py-2.5 font-semibold">Parameter</th>
                    <th className="px-4 py-2.5 font-semibold">Submitted Value</th>
                    <th className="px-4 py-2.5 font-semibold">Unit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#edf0e8]">
                  {SOIL_FEATURES.map((f) => (
                    <tr key={f.key}>
                      <td className="px-4 py-2.5 font-medium text-[#0F1F0D]">
                        {f.label}
                      </td>
                      <td className="px-4 py-2.5 font-semibold text-[#0F260C]">
                        {active.input_parameters[f.key]}
                      </td>
                      <td className="px-4 py-2.5 text-[#5E6A5A]">{f.unit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Top 5 Predictions */}
          <div className="print-break-inside-avoid mt-8">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#0F1F0D]">
              2. Top Ranked Crop Predictions
            </h3>
            <div className="mt-3 overflow-hidden rounded-xl border border-[#dce2d0]">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#f6f7f1] text-[#5c665d]">
                  <tr>
                    <th className="px-4 py-2.5 font-semibold">Rank</th>
                    <th className="px-4 py-2.5 font-semibold">Crop Name</th>
                    <th className="px-4 py-2.5 font-semibold">Category</th>
                    <th className="px-4 py-2.5 font-semibold text-right">
                      Model Confidence
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#edf0e8]">
                  {active.top_recommendations.map((pred) => (
                    <tr key={pred.crop}>
                      <td className="px-4 py-2.5 text-[#5E6A5A]">#{pred.rank}</td>
                      <td className="px-4 py-2.5 font-semibold text-[#0F1F0D]">
                        {formatCropName(pred.crop)}
                      </td>
                      <td className="px-4 py-2.5 text-[#5c665d]">
                        {getCropMeta(pred.crop).category}
                      </td>
                      <td className="px-4 py-2.5 text-right font-semibold text-[#0F260C]">
                        {pred.confidence !== null && pred.confidence !== undefined
                          ? `${(pred.confidence * 100).toFixed(2)}%`
                          : "Unavailable"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Model Metadata */}
          <div className="print-break-inside-avoid mt-8">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#0F1F0D]">
              3. Model Information
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs">
              <div className="rounded-xl border border-[#dce2d0] bg-[#f6f7f1] p-3.5">
                <span className="text-[#5E6A5A]">Model Name</span>
                <p className="mt-0.5 font-semibold text-[#0F1F0D]">
                  {active.model_name}
                </p>
              </div>
              <div className="rounded-xl border border-[#dce2d0] bg-[#f6f7f1] p-3.5">
                <span className="text-[#5E6A5A]">Estimator Class</span>
                <p className="mt-0.5 font-semibold text-[#0F1F0D]">
                  {active.model_type}
                </p>
              </div>
              <div className="rounded-xl border border-[#dce2d0] bg-[#f6f7f1] p-3.5 sm:col-span-2">
                <span className="text-[#5E6A5A]">Feature Order</span>
                <p className="mt-0.5 font-medium text-[#0F1F0D]">
                  {active.feature_columns.join(" → ")}
                </p>
              </div>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="print-break-inside-avoid mt-8 rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-xs leading-relaxed text-amber-950">
            <div className="flex items-start gap-2.5">
              <AlertTriangle className="h-4 w-4 shrink-0 text-amber-700 mt-0.5" />
              <div>
                <p className="font-semibold">Important Agricultural Disclaimer</p>
                <p className="mt-1">
                  {active.disclaimer} This report is generated by AgriMind AI as a decision-support summary and should not replace professional soil laboratory testing or local agricultural extension guidance.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}
