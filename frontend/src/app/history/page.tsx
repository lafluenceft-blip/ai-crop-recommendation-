"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowUpDown,
  Eye,
  FileDown,
  History as HistoryIcon,
  Search,
  Sprout,
  Trash2,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { CropVisual } from "@/components/CropVisual";
import { useApp } from "@/context/AppContext";
import { formatCropName } from "@/lib/constants";
import { SavedRecommendation } from "@/types";

type SortKey = "newest" | "oldest" | "crop_asc" | "confidence_desc";

export default function HistoryPage() {
  const router = useRouter();
  const {
    history,
    deleteHistoryItem,
    clearHistory,
    setLatestResult,
    notify,
    searchQuery,
    setSearchQuery,
  } = useApp();

  const [cropFilter, setCropFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState<SortKey>("newest");
  const [selected, setSelected] = useState<SavedRecommendation | null>(null);

  const uniqueCrops = useMemo(() => {
    const set = new Set<string>();
    history.forEach((h) => set.add(h.recommended_crop));
    return Array.from(set).sort();
  }, [history]);

  const filteredHistory = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return history
      .filter((item) => {
        if (cropFilter !== "all" && item.recommended_crop !== cropFilter) {
          return false;
        }
        if (!q) return true;
        return (
          item.recommended_crop.toLowerCase().includes(q) ||
          formatCropName(item.recommended_crop).toLowerCase().includes(q) ||
          item.model_name.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        if (sortBy === "oldest") {
          return (
            new Date(a.predicted_at).getTime() -
            new Date(b.predicted_at).getTime()
          );
        }
        if (sortBy === "crop_asc") {
          return a.recommended_crop.localeCompare(b.recommended_crop);
        }
        if (sortBy === "confidence_desc") {
          const ca = a.top_recommendations[0]?.confidence ?? -1;
          const cb = b.top_recommendations[0]?.confidence ?? -1;
          return cb - ca;
        }
        return (
          new Date(b.predicted_at).getTime() -
          new Date(a.predicted_at).getTime()
        );
      });
  }, [history, searchQuery, cropFilter, sortBy]);

  const handleViewDetails = (item: SavedRecommendation) => {
    setSelected(item);
  };

  const handleOpenInResults = (item: SavedRecommendation) => {
    setLatestResult(item);
    router.push("/results");
  };

  const handleOpenReport = (item: SavedRecommendation) => {
    setLatestResult(item);
    router.push("/reports");
  };

  const handleDelete = (id: string, crop: string) => {
    deleteHistoryItem(id);
    if (selected?.id === id) setSelected(null);
    notify("info", "Entry removed", `Deleted ${formatCropName(crop)} record.`);
  };

  return (
    <AppShell>
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#5E9E26]">
            Records
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-[#0F1F0D] sm:text-3xl">
            Recommendation History
          </h1>
          <p className="mt-1 text-sm text-[#5E6A5A]">
            Review, search, sort, export, or remove your locally saved model predictions.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {history.length > 0 && (
            <button
              type="button"
              onClick={() => {
                clearHistory();
                setSelected(null);
                notify("info", "History cleared", "All local recommendations were removed.");
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-white px-3.5 py-2 text-xs font-semibold text-red-700 hover:bg-red-50 transition-colors cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Clear All</span>
            </button>
          )}
          <Link
            href="/recommend"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F260C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#173613] transition-colors"
          >
            <Sprout className="h-4 w-4 text-[#9FE03A]" />
            <span>New Recommendation</span>
          </Link>
        </div>
      </div>

      {/* Filter & Sort Controls */}
      <div className="mt-6 grid grid-cols-1 gap-3 rounded-2xl border border-[#dce2d0] bg-white p-4 sm:grid-cols-12">
        <div className="relative sm:col-span-5">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#5E6A5A]" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter by crop or model name..."
            className="w-full rounded-xl border border-[#cbd4bc] bg-[#f6f7f1] py-2 pl-9 pr-3 text-xs text-[#0F1F0D] focus:border-[#0F260C] focus:bg-white focus:outline-none"
          />
        </div>

        <div className="sm:col-span-4">
          <select
            value={cropFilter}
            onChange={(e) => setCropFilter(e.target.value)}
            aria-label="Filter by crop"
            className="w-full rounded-xl border border-[#cbd4bc] bg-[#f6f7f1] px-3 py-2 text-xs font-medium text-[#0F1F0D] focus:border-[#0F260C] focus:bg-white focus:outline-none"
          >
            <option value="all">All crops ({history.length})</option>
            {uniqueCrops.map((c) => (
              <option key={c} value={c}>
                {formatCropName(c)}
              </option>
            ))}
          </select>
        </div>

        <div className="relative sm:col-span-3">
          <ArrowUpDown className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#5E6A5A]" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortKey)}
            aria-label="Sort recommendations"
            className="w-full rounded-xl border border-[#cbd4bc] bg-[#f6f7f1] py-2 pl-8 pr-3 text-xs font-medium text-[#0F1F0D] focus:border-[#0F260C] focus:bg-white focus:outline-none"
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="crop_asc">Crop (A–Z)</option>
            <option value="confidence_desc">Highest confidence</option>
          </select>
        </div>
      </div>

      {/* Table / Empty State */}
      {filteredHistory.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-[#cbd4bc] bg-white p-12 text-center">
          <HistoryIcon className="mx-auto h-9 w-9 text-[#5E6A5A]" />
          <h2 className="mt-3 text-base font-semibold text-[#0F1F0D]">
            {history.length === 0
              ? "No recommendations saved yet"
              : "No matching records"}
          </h2>
          <p className="mt-1 text-xs text-[#5E6A5A]">
            {history.length === 0
              ? "Run a soil analysis to save real model predictions to your local workspace."
              : "Try clearing your search term or selecting a different crop filter."}
          </p>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className={selected ? "lg:col-span-8" : "lg:col-span-12"}>
            <div className="overflow-x-auto rounded-2xl border border-[#dce2d0] bg-white">
              <table className="w-full min-w-[680px] text-left text-xs">
                <thead className="border-b border-[#edf0e8] bg-[#f6f7f1] text-[#5E6A5A]">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Recommended Crop</th>
                    <th className="px-4 py-3 font-semibold">Date</th>
                    <th className="px-4 py-3 font-semibold">Soil Inputs (N-P-K / pH)</th>
                    <th className="px-4 py-3 font-semibold">Model</th>
                    <th className="px-4 py-3 font-semibold">Confidence</th>
                    <th className="px-4 py-3 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#edf0e8]">
                  {filteredHistory.map((item) => {
                    const conf = item.top_recommendations[0]?.confidence;
                    const isSelected = selected?.id === item.id;
                    return (
                      <tr
                        key={item.id}
                        className={`transition-colors ${
                          isSelected ? "bg-[#f1f6f1]" : "hover:bg-[#f9faf7]"
                        }`}
                      >
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2.5">
                            <CropVisual crop={item.recommended_crop} size="sm" />
                            <span className="font-semibold text-[#0F1F0D]">
                              {formatCropName(item.recommended_crop)}
                            </span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-[#5c665d]">
                          {new Date(item.predicted_at).toLocaleDateString()}
                        </td>
                        <td className="px-4 py-3 text-[#5c665d]">
                          {item.input_parameters.N} · {item.input_parameters.P} ·{" "}
                          {item.input_parameters.K} / pH {item.input_parameters.ph}
                        </td>
                        <td className="px-4 py-3 text-[#5c665d]">
                          {item.model_name}
                        </td>
                        <td className="px-4 py-3 font-semibold text-[#0F260C]">
                          {conf !== null && conf !== undefined
                            ? `${(conf * 100).toFixed(1)}%`
                            : "N/A"}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => handleViewDetails(item)}
                              title="View details"
                              className="rounded-lg p-1.5 text-[#5c665d] hover:bg-[#e8eee7] hover:text-[#0F260C] cursor-pointer"
                            >
                              <Eye className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleOpenReport(item)}
                              title="Generate PDF report"
                              className="rounded-lg p-1.5 text-[#5c665d] hover:bg-[#e8eee7] hover:text-[#0F260C] cursor-pointer"
                            >
                              <FileDown className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                handleDelete(item.id, item.recommended_crop)
                              }
                              title="Delete entry"
                              className="rounded-lg p-1.5 text-[#5E6A5A] hover:bg-red-50 hover:text-red-600 cursor-pointer"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Detail side panel */}
          {selected && (
            <div className="lg:col-span-4 rounded-2xl border border-[#dce2d0] bg-white p-5 self-start">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5E9E26]">
                    Prediction Details
                  </span>
                  <h3 className="mt-0.5 text-xl font-semibold text-[#0F1F0D]">
                    {formatCropName(selected.recommended_crop)}
                  </h3>
                  <p className="text-[11px] text-[#5E6A5A]">
                    {new Date(selected.predicted_at).toLocaleString()}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="text-xs text-[#5E6A5A] hover:text-[#0F1F0D]"
                >
                  Close
                </button>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
                {Object.entries(selected.input_parameters).map(([k, v]) => (
                  <div
                    key={k}
                    className="rounded-lg border border-[#edf0e8] bg-[#f6f7f1] px-3 py-2 flex justify-between"
                  >
                    <span className="text-[#5E6A5A] uppercase font-medium">
                      {k}
                    </span>
                    <span className="font-semibold text-[#0F1F0D]">{v}</span>
                  </div>
                ))}
              </div>

              <div className="mt-4">
                <p className="text-xs font-semibold text-[#0F1F0D] mb-2">
                  Top Ranked Predictions
                </p>
                <div className="space-y-1.5">
                  {selected.top_recommendations.map((t) => (
                    <div
                      key={t.crop}
                      className="flex items-center justify-between text-xs rounded-lg bg-[#f6f7f1] px-3 py-1.5"
                    >
                      <span className="text-[#0F1F0D]">
                        #{t.rank} {formatCropName(t.crop)}
                      </span>
                      <span className="font-semibold text-[#0F260C]">
                        {t.confidence !== null && t.confidence !== undefined
                          ? `${(t.confidence * 100).toFixed(1)}%`
                          : "N/A"}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex gap-2">
                <button
                  type="button"
                  onClick={() => handleOpenInResults(selected)}
                  className="flex-1 rounded-xl bg-[#0F260C] px-3 py-2 text-xs font-semibold text-white hover:bg-[#173613] cursor-pointer"
                >
                  Full Results
                </button>
                <button
                  type="button"
                  onClick={() => handleOpenReport(selected)}
                  className="flex-1 rounded-xl border border-[#cbd4bc] bg-white px-3 py-2 text-xs font-semibold text-[#0F1F0D] hover:bg-[#f1f3ec] cursor-pointer"
                >
                  PDF Report
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </AppShell>
  );
}
