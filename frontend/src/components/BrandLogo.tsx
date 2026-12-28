import React from "react";

interface BrandLogoProps {
  compact?: boolean;
  dark?: boolean;
}

export function BrandLogo({ compact = false, dark = false }: BrandLogoProps) {
  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      {/* Agrezen-inspired circular organic leaf emblem */}
      <div
        className={`flex h-9 w-9 items-center justify-center rounded-full border-2 transition-colors ${
          dark
            ? "bg-[#9FE03A]/15 border-[#9FE03A] text-[#9FE03A]"
            : "bg-[#0F260C] border-[#8DC63F] text-[#9FE03A]"
        }`}
      >
        <svg
          width="19"
          height="19"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M12 20V11M12 11C12 7 15 4.5 19.5 4.5C19.5 9 16.5 12 12 11ZM12 13C12 9.5 9.2 7 5 7C5 11 7.8 13.8 12 13Z"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      {!compact && (
        <div className="flex flex-col leading-none">
          <span
            className={`text-[16px] font-bold tracking-tight ${
              dark ? "text-white" : "text-[#0F1F0D]"
            }`}
          >
            AgriMind{" "}
            <span className={dark ? "text-[#9FE03A]" : "text-[#5E9E26]"}>AI</span>
          </span>
          <span
            className={`mt-0.5 text-[10px] font-medium tracking-wider uppercase ${
              dark ? "text-[#b6cba7]" : "text-[#5E6A5A]"
            }`}
          >
            Smart Organic Tech
          </span>
        </div>
      )}
    </div>
  );
}
