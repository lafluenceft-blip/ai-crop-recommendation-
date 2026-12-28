"use client";

import React, { useState } from "react";
import { Sprout, Wheat, Leaf, Cherry, Sun, Droplets } from "lucide-react";
import { getCropMeta } from "@/lib/constants";

interface CropVisualProps {
  crop: string;
  size?: "sm" | "md" | "lg";
}

function getCategoryIcon(category: string) {
  const lower = category.toLowerCase();
  if (lower.includes("cereal") || lower.includes("grain")) return Wheat;
  if (lower.includes("fruit") || lower.includes("citrus") || lower.includes("melon")) return Cherry;
  if (lower.includes("fiber")) return Sun;
  if (lower.includes("plantation")) return Droplets;
  if (lower.includes("pulse") || lower.includes("legume")) return Leaf;
  return Sprout;
}

export function CropVisual({ crop, size = "lg" }: CropVisualProps) {
  const meta = getCropMeta(crop);
  const Icon = getCategoryIcon(meta.category);
  const slug = crop.toLowerCase().trim();
  const [imgError, setImgError] = useState(false);

  if (size === "sm") {
    return (
      <div
        className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl border border-black/5 flex items-center justify-center"
        style={{ backgroundColor: meta.tintBg, color: meta.accentColor }}
      >
        {!imgError ? (
          <img
            src={`/images/crops/${slug}.jpg`}
            alt={meta.displayName}
            onError={() => setImgError(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <Icon className="h-5 w-5" />
        )}
      </div>
    );
  }

  if (size === "md") {
    return (
      <div
        className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl border border-black/5 flex items-center justify-center"
        style={{ backgroundColor: meta.tintBg, color: meta.accentColor }}
      >
        {!imgError ? (
          <img
            src={`/images/crops/${slug}.jpg`}
            alt={meta.displayName}
            onError={() => setImgError(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <Icon className="h-7 w-7" />
        )}
      </div>
    );
  }

  return (
    <div
      className="relative flex h-52 w-full items-center justify-center overflow-hidden rounded-2xl border border-black/5"
      style={{ backgroundColor: meta.tintBg }}
    >
      {!imgError ? (
        <>
          <img
            src={`/images/crops/${slug}.jpg`}
            alt={meta.displayName}
            onError={() => setImgError(true)}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
          <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
            <div>
              <span className="inline-block rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-semibold text-[#0F260C] backdrop-blur-sm">
                {meta.category}
              </span>
              <p className="mt-1 text-xs font-medium text-white drop-shadow-sm">
                {meta.seasonNote}
              </p>
            </div>
          </div>
        </>
      ) : (
        <div className="relative z-10 flex flex-col items-center gap-2.5 text-center px-4">
          <div
            className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-sm border border-black/5"
            style={{ color: meta.accentColor }}
          >
            <Icon className="h-8 w-8" strokeWidth={1.8} />
          </div>
          <div>
            <span
              className="inline-block rounded-full px-2.5 py-0.5 text-[11px] font-medium bg-white/80 border border-black/5"
              style={{ color: meta.accentColor }}
            >
              {meta.category}
            </span>
            <p className="mt-1 text-xs text-[#546057]">{meta.seasonNote}</p>
          </div>
        </div>
      )}
    </div>
  );
}
