"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Info, Search, Sprout } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { CropVisual } from "@/components/CropVisual";
import { SOIL_FEATURES, formatCropName, getCropMeta } from "@/lib/constants";
import rawProfiles from "@/lib/cropProfiles.json";

interface SensorStat {
  mean: number;
  min: number;
  max: number;
}

interface CropProfile {
  crop: string;
  sample_count: number;
  sensors: Record<string, SensorStat>;
}

const PROFILES: CropProfile[] = Object.values(
  rawProfiles as Record<string, CropProfile>
).sort((a, b) => a.crop.localeCompare(b.crop));

export default function CropGuidePage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const categories = useMemo(() => {
    const set = new Set<string>();
    PROFILES.forEach((p) => set.add(getCropMeta(p.crop).category));
    return Array.from(set).sort();
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return PROFILES.filter((p) => {
      const meta = getCropMeta(p.crop);
      if (category !== "all" && meta.category !== category) return false;
      if (!q) return true;
      return (
        p.crop.toLowerCase().includes(q) ||
        meta.displayName.toLowerCase().includes(q) ||
        meta.category.toLowerCase().includes(q)
      );
    });
  }, [search, category]);

  return (
    <AppShell>
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#5E9E26]">
            Crop Catalog
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-[#0F1F0D] sm:text-3xl">
            Crop Images &amp; Sensor Values
          </h1>
          <p className="mt-1 text-sm text-[#5E6A5A]">
            Browse all {PROFILES.length} trained crop classes with their real photographs and exact dataset sensor ranges (mean, min, max).
          </p>
        </div>

        <Link
          href="/recommend"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F260C] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#173613] transition-colors shrink-0"
        >
          <Sprout className="h-4 w-4 text-[#9FE03A]" />
          <span>Open Crop Analyser</span>
        </Link>
      </div>

      {/* Reference note */}
      <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-[#dce6d8] bg-[#edf4e2]/60 p-4 text-xs leading-relaxed text-[#425245]">
        <Info className="h-4 w-4 shrink-0 text-[#0F260C] mt-0.5" />
        <p>
          Sensor values below represent descriptive statistics (<strong>mean</strong> and{" "}
          <strong>min–max</strong>) computed directly from the 100 recorded samples per crop in{" "}
          <code>Crop_recommendation.csv</code>. Click <strong>Test in Analyser</strong> on any crop to auto-fill its mean values and run a real ML prediction.
        </p>
      </div>

      {/* Search & Category Filters */}
      <div className="mt-6 grid grid-cols-1 gap-3 rounded-2xl border border-[#dce2d0] bg-white p-4 sm:grid-cols-12">
        <div className="relative sm:col-span-7">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#5E6A5A]" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search crops (e.g. rice, mango, chickpea)..."
            className="w-full rounded-xl border border-[#cbd4bc] bg-[#f6f7f1] py-2 pl-9 pr-3 text-xs text-[#0F1F0D] focus:border-[#0F260C] focus:bg-white focus:outline-none"
          />
        </div>
        <div className="sm:col-span-5">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-label="Filter by crop category"
            className="w-full rounded-xl border border-[#cbd4bc] bg-[#f6f7f1] px-3 py-2 text-xs font-medium text-[#0F1F0D] focus:border-[#0F260C] focus:bg-white focus:outline-none"
          >
            <option value="all">All categories ({PROFILES.length} crops)</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Crop Cards Grid */}
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((profile) => {
          const meta = getCropMeta(profile.crop);
          return (
            <div
              key={profile.crop}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#dce2d0] bg-white p-4 transition-shadow hover:shadow-md"
            >
              <CropVisual crop={profile.crop} size="lg" />

              <div className="mt-4 flex items-start justify-between gap-2">
                <div>
                  <h2 className="text-lg font-semibold text-[#0F1F0D]">
                    {formatCropName(profile.crop)}
                  </h2>
                  <p className="text-[11px] text-[#5E6A5A]">
                    {meta.category} · {profile.sample_count} dataset samples
                  </p>
                </div>
                <code className="rounded bg-[#f1f3ec] px-1.5 py-0.5 text-[10px] font-medium text-[#5c665d]">
                  {profile.crop}
                </code>
              </div>

              {/* All 7 Sensor Values */}
              <div className="mt-4 overflow-hidden rounded-xl border border-[#eaede6]">
                <table className="w-full text-left text-[11px]">
                  <thead className="bg-[#f6f7f1] text-[#5E6A5A]">
                    <tr>
                      <th className="px-2.5 py-1.5 font-semibold">Sensor</th>
                      <th className="px-2.5 py-1.5 font-semibold text-right">Mean</th>
                      <th className="px-2.5 py-1.5 font-semibold text-right">Range</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#edf0e8] bg-white">
                    {SOIL_FEATURES.map((f) => {
                      const stat = profile.sensors[f.key];
                      if (!stat) return null;
                      return (
                        <tr key={f.key}>
                          <td className="px-2.5 py-1.5 font-medium text-[#0F1F0D]">
                            {f.shortLabel}{" "}
                            <span className="text-[#9aa59d] font-normal">
                              ({f.unit})
                            </span>
                          </td>
                          <td className="px-2.5 py-1.5 text-right font-semibold text-[#0F260C]">
                            {stat.mean}
                          </td>
                          <td className="px-2.5 py-1.5 text-right text-[#5E6A5A]">
                            {stat.min}–{stat.max}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <Link
                href={`/recommend?crop=${encodeURIComponent(profile.crop)}`}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#f1f5ed] px-4 py-2.5 text-xs font-semibold text-[#0F260C] hover:bg-[#0F260C] hover:text-white transition-colors"
              >
                <span>Test in Analyser</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          );
        })}
      </div>
    </AppShell>
  );
}
