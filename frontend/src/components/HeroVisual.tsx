"use client";

import React from "react";
import { motion } from "framer-motion";
import { Activity, Droplets, FlaskConical, Sprout, Thermometer } from "lucide-react";

export function HeroVisual() {
  return (
    <div className="relative w-full">
      {/* Main architectural field visualization card */}
      <div className="relative overflow-hidden rounded-3xl border border-[#dce2d0] bg-white p-4 shadow-[0_20px_50px_-24px_rgba(23,77,54,0.18)] sm:p-5">
        {/* Top bar */}
        <div className="mb-3 flex items-center justify-between border-b border-[#eef0ea] pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#0F260C]" />
            <span className="text-xs font-medium text-[#0F1F0D]">
              Precision Field Intelligence
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f1f5ed] px-2.5 py-0.5 text-[11px] font-medium text-[#0F260C]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#5E9E26]" />
            Live ML Inference
          </span>
        </div>

        {/* Architectural top-down crop plot illustration */}
        <div className="relative overflow-hidden rounded-2xl bg-[#0F260C] aspect-[16/10]">
          <svg
            viewBox="0 0 640 400"
            className="h-full w-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="Modern precision agriculture field layout with subtle soil data overlays"
          >
            {/* Base agricultural zones */}
            <rect width="640" height="400" fill="#0F260C" />
            <rect x="0" y="0" width="220" height="215" fill="#132E0F" />
            <rect x="224" y="0" width="208" height="175" fill="#1B3E15" />
            <rect x="436" y="0" width="204" height="240" fill="#10280D" />
            <rect x="0" y="219" width="220" height="181" fill="#204819" />
            <rect x="224" y="179" width="208" height="221" fill="#5E9E26" />
            <rect x="436" y="244" width="204" height="156" fill="#236446" />

            {/* Subtle crop row patterns */}
            <g stroke="#9FE03A" strokeOpacity="0.14" strokeWidth="1.5">
              {Array.from({ length: 14 }).map((_, i) => (
                <line key={`a-${i}`} x1={14 + i * 15} y1="12" x2={14 + i * 15} y2="205" />
              ))}
              {Array.from({ length: 11 }).map((_, i) => (
                <line key={`b-${i}`} x1="236" y1={14 + i * 14} x2="420" y2={14 + i * 14} />
              ))}
              {Array.from({ length: 12 }).map((_, i) => (
                <line key={`c-${i}`} x1={450 + i * 15} y1="12" x2={450 + i * 15} y2="228" />
              ))}
              {Array.from({ length: 11 }).map((_, i) => (
                <line key={`d-${i}`} x1="12" y1={232 + i * 14} x2="208" y2={232 + i * 14} />
              ))}
              {Array.from({ length: 13 }).map((_, i) => (
                <line key={`e-${i}`} x1={236 + i * 15} y1="192" x2={236 + i * 15} y2="388" />
              ))}
              {Array.from({ length: 9 }).map((_, i) => (
                <line key={`f-${i}`} x1="450" y1={260 + i * 14} x2="626" y2={260 + i * 14} />
              ))}
            </g>

            {/* Subtle topographic contour lines */}
            <path
              d="M-20 120 C 120 80, 260 220, 420 150 C 520 105, 580 140, 660 95"
              stroke="#9FE03A"
              strokeOpacity="0.28"
              strokeWidth="1.25"
              strokeDasharray="4 4"
            />
            <path
              d="M-20 275 C 140 245, 290 340, 450 280 C 540 246, 595 290, 660 265"
              stroke="#FFFFFF"
              strokeOpacity="0.18"
              strokeWidth="1.2"
            />

            {/* Precision field plot boundaries */}
            <g stroke="#F6F7F1" strokeOpacity="0.22" strokeWidth="1.2">
              <line x1="222" y1="0" x2="222" y2="400" />
              <line x1="434" y1="0" x2="434" y2="400" />
              <line x1="0" y1="217" x2="222" y2="217" />
              <line x1="222" y1="177" x2="434" y2="177" />
              <line x1="434" y1="242" x2="640" y2="242" />
            </g>

            {/* Sensor nodes & connecting vector */}
            <path
              d="M118 112 L328 268 L536 142"
              stroke="#9FE03A"
              strokeOpacity="0.65"
              strokeWidth="1.4"
            />
            {[
              { x: 118, y: 112, label: "N · P · K" },
              { x: 328, y: 268, label: "Soil pH" },
              { x: 536, y: 142, label: "Climate" },
            ].map((node) => (
              <g key={node.label}>
                <circle cx={node.x} cy={node.y} r="14" fill="#9FE03A" fillOpacity="0.18" />
                <circle cx={node.x} cy={node.y} r="5.5" fill="#9FE03A" />
                <circle cx={node.x} cy={node.y} r="2.2" fill="#0F260C" />
                <rect
                  x={node.x - 32}
                  y={node.y - 34}
                  width="64"
                  height="20"
                  rx="6"
                  fill="#0B1C09"
                  fillOpacity="0.88"
                />
                <text
                  x={node.x}
                  y={node.y - 20.5}
                  textAnchor="middle"
                  fill="#F6F7F1"
                  fontSize="10"
                  fontWeight="500"
                  fontFamily="Inter, system-ui, sans-serif"
                >
                  {node.label}
                </text>
              </g>
            ))}

            {/* Highlighted active plot corner markers */}
            <g stroke="#9FE03A" strokeWidth="2" strokeLinecap="round">
              <path d="M234 190 H248 M234 190 V204" />
              <path d="M422 190 H408 M422 190 V204" />
              <path d="M234 386 H248 M234 386 V372" />
              <path d="M422 386 H408 M422 386 V372" />
            </g>
          </svg>

          {/* Subtle bottom label inside visual */}
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-xl bg-[#0B1C09]/80 px-3.5 py-2.5 backdrop-blur-sm border border-white/10">
            <div className="flex items-center gap-2 text-white">
              <Sprout className="h-4 w-4 text-[#9FE03A]" />
              <span className="text-xs font-medium">7 soil &amp; climate parameters analyzed</span>
            </div>
            <span className="text-[11px] font-medium text-[#9FE03A]">
              Trained ML Classifier
            </span>
          </div>
        </div>

        {/* Lower subtle telemetry strip */}
        <div className="mt-3.5 grid grid-cols-3 gap-2.5">
          {[
            { icon: FlaskConical, label: "Soil NPK + pH", value: "4 features" },
            { icon: Thermometer, label: "Temp & Humidity", value: "2 features" },
            { icon: Droplets, label: "Rainfall Input", value: "1 feature" },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-[#eaede6] bg-[#f6f7f1] px-3 py-2.5"
            >
              <div className="flex items-center gap-1.5 text-[#5E9E26]">
                <item.icon className="h-3.5 w-3.5" />
                <span className="text-[11px] font-medium text-[#5E6A5A] truncate">
                  {item.label}
                </span>
              </div>
              <p className="mt-1 text-xs font-semibold text-[#0F1F0D]">{item.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Floating subtle insight card */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.25 }}
        className="hidden sm:flex items-center gap-3 rounded-2xl border border-[#dce2d0] bg-white px-4 py-3 shadow-[0_14px_30px_-14px_rgba(23,77,54,0.2)] absolute -left-6 bottom-12"
      >
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#edf4e2] text-[#0F260C]">
          <Activity className="h-4.5 w-4.5" />
        </div>
        <div>
          <p className="text-[11px] font-medium text-[#5E6A5A]">Real Model Output</p>
          <p className="text-xs font-semibold text-[#0F1F0D]">Top-5 ranked predictions</p>
        </div>
      </motion.div>
    </div>
  );
}
