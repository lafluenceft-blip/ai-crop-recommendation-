"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Database,
  Loader2,
  MousePointerClick,
  Search,
} from "lucide-react";
import { api } from "@/lib/api";
import { formatCropName } from "@/lib/constants";
import { DatasetResponse, DatasetRow } from "@/types";
import { CropVisual } from "./CropVisual";

interface DatasetSelectorPanelProps {
  selectedRowId: number | null;
  onSelectRow: (row: DatasetRow) => void;
}

export function DatasetSelectorPanel({
  selectedRowId,
  onSelectRow,
}: DatasetSelectorPanelProps) {
  const [data, setData] = useState<DatasetResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [cropFilter, setCropFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const fetchRows = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.dataset({
        crop: cropFilter,
        search: search.trim() || undefined,
        page,
        page_size: 20,
      });
      setData(res);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load training dataset from backend."
      );
    } finally {
      setLoading(false);
    }
  }, [cropFilter, search, page]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void fetchRows();
    }, 150);
    return () => window.clearTimeout(timer);
  }, [fetchRows]);

  const handleCropChange = (val: string) => {
    setCropFilter(val);
    setPage(1);
  };

  const handleSearchChange = (val: string) => {
    setSearch(val);
    setPage(1);
  };

  return (
    <aside className="rounded-2xl border border-[#dce2d0] bg-white flex flex-col xl:sticky xl:top-20 xl:max-h-[calc(100vh-6.5rem)] overflow-hidden">
      {/* Header */}
      <div className="border-b border-[#edf0e8] p-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#edf4e2] text-[#0F260C]">
              <Database className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-[#0F1F0D]">
                Trained Dataset
              </h2>
              <p className="text-[11px] text-[#5E6A5A]">
                {data
                  ? `${data.total.toLocaleString()} recorded rows · Click to auto-fill`
                  : "Crop_recommendation.csv"}
              </p>
            </div>
          </div>
          <MousePointerClick className="h-4 w-4 text-[#5E9E26] shrink-0" />
        </div>

        {/* Filter Controls */}
        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-1">
          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#5E6A5A]" />
            <input
              type="search"
              value={search}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search crop label..."
              className="w-full rounded-lg border border-[#cbd4bc] bg-[#f6f7f1] py-1.5 pl-8 pr-2.5 text-xs text-[#0F1F0D] placeholder:text-[#5E6A5A] focus:border-[#0F260C] focus:bg-white focus:outline-none"
            />
          </div>
          <select
            value={cropFilter}
            onChange={(e) => handleCropChange(e.target.value)}
            aria-label="Filter trained dataset by crop"
            className="w-full rounded-lg border border-[#cbd4bc] bg-[#f6f7f1] px-2.5 py-1.5 text-xs font-medium text-[#0F1F0D] focus:border-[#0F260C] focus:bg-white focus:outline-none"
          >
            <option value="all">
              All crops {data ? `(${data.crops.length})` : ""}
            </option>
            {data?.crops.map((crop) => (
              <option key={crop} value={crop}>
                {formatCropName(crop)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Scrollable Rows */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2 min-h-[260px] max-h-[520px] xl:max-h-none">
        {loading && !data ? (
          <div className="flex flex-col items-center justify-center py-12 text-xs text-[#5E6A5A]">
            <Loader2 className="h-5 w-5 animate-spin text-[#5E9E26] mb-2" />
            <span>Loading training dataset...</span>
          </div>
        ) : error ? (
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900">
            <p className="font-semibold">Dataset unavailable</p>
            <p className="mt-1 leading-relaxed text-amber-800">{error}</p>
            <button
              type="button"
              onClick={() => void fetchRows()}
              className="mt-2.5 rounded-lg bg-white border border-amber-300 px-3 py-1 text-[11px] font-semibold text-amber-900 hover:bg-amber-100 cursor-pointer"
            >
              Retry
            </button>
          </div>
        ) : data && data.rows.length === 0 ? (
          <div className="py-10 text-center text-xs text-[#5E6A5A]">
            No matching rows found in dataset.
          </div>
        ) : (
          data?.rows.map((row) => {
            const isSelected = selectedRowId === row.row_id;
            return (
              <button
                key={row.row_id}
                type="button"
                onClick={() => onSelectRow(row)}
                className={`w-full text-left rounded-xl border p-3 transition-all cursor-pointer ${
                  isSelected
                    ? "border-[#0F260C] bg-[#edf4e2] ring-1 ring-[#0F260C]/20"
                    : "border-[#eaede6] bg-[#f9faf7] hover:border-[#5E9E26] hover:bg-white"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <CropVisual crop={row.label} size="sm" />
                    <div className="min-w-0">
                      <span className="block text-xs font-semibold text-[#0F260C] truncate">
                        {formatCropName(row.label)}
                      </span>
                      <span className="block text-[10px] font-medium text-[#5E6A5A]">
                        Row #{row.row_id}
                      </span>
                    </div>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold shrink-0 ${
                      isSelected
                        ? "bg-[#0F260C] text-[#9FE03A]"
                        : "bg-white border border-[#dce2d6] text-[#5E9E26]"
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <Check className="h-2.5 w-2.5" />
                        Selected
                      </>
                    ) : (
                      "Use values"
                    )}
                  </span>
                </div>

                <div className="mt-2 grid grid-cols-4 gap-x-2 gap-y-1 text-[11px]">
                  <span className="text-[#5c665d]">
                    <strong className="font-medium text-[#0F1F0D]">N</strong> {row.N}
                  </span>
                  <span className="text-[#5c665d]">
                    <strong className="font-medium text-[#0F1F0D]">P</strong> {row.P}
                  </span>
                  <span className="text-[#5c665d]">
                    <strong className="font-medium text-[#0F1F0D]">K</strong> {row.K}
                  </span>
                  <span className="text-[#5c665d]">
                    <strong className="font-medium text-[#0F1F0D]">pH</strong> {row.ph}
                  </span>
                  <span className="col-span-2 text-[#5c665d]">
                    <strong className="font-medium text-[#0F1F0D]">Temp</strong>{" "}
                    {row.temperature}°C
                  </span>
                  <span className="col-span-2 text-[#5c665d]">
                    <strong className="font-medium text-[#0F1F0D]">Hum</strong>{" "}
                    {row.humidity}%
                  </span>
                  <span className="col-span-4 text-[#5c665d]">
                    <strong className="font-medium text-[#0F1F0D]">Rain</strong>{" "}
                    {row.rainfall} mm
                  </span>
                </div>
              </button>
            );
          })
        )}
      </div>

      {/* Pagination Footer */}
      {data && data.total > 0 && (
        <div className="border-t border-[#edf0e8] bg-[#f6f7f1] px-3.5 py-2.5 flex items-center justify-between text-[11px]">
          <span className="text-[#5c665d] font-medium">
            Page {data.page} of {data.total_pages}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={page <= 1 || loading}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#cbd4bc] bg-white text-[#0F1F0D] hover:bg-[#edf4e2] disabled:opacity-40 cursor-pointer"
              aria-label="Previous dataset page"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              disabled={page >= data.total_pages || loading}
              onClick={() => setPage((p) => Math.min(data.total_pages, p + 1))}
              className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#cbd4bc] bg-white text-[#0F1F0D] hover:bg-[#edf4e2] disabled:opacity-40 cursor-pointer"
              aria-label="Next dataset page"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </aside>
  );
}
