"use client";

import React, { useState } from "react";
import { Info } from "lucide-react";

interface TooltipProps {
  content: string;
}

export function Tooltip({ content }: TooltipProps) {
  const [open, setOpen] = useState(false);

  return (
    <span
      className="relative inline-flex items-center"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        onBlur={() => setOpen(false)}
        aria-label="Field information"
        className="text-[#5E6A5A] hover:text-[#0F260C] focus:outline-none transition-colors rounded-full p-0.5"
      >
        <Info className="h-3.5 w-3.5" />
      </button>
      {open && (
        <span
          role="tooltip"
          className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-30 w-56 rounded-lg bg-[#0F1F0D] px-3 py-2 text-xs leading-relaxed text-[#F6F7F1] shadow-lg pointer-events-none"
        >
          {content}
          <span className="absolute top-full left-1/2 -translate-x-1/2 -mt-px border-4 border-transparent border-t-[#0F1F0D]" />
        </span>
      )}
    </span>
  );
}
