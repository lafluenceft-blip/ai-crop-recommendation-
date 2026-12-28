"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";
import { ToastMessage } from "@/types";

interface ToastContainerProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export function ToastContainer({ toasts, onDismiss }: ToastContainerProps) {
  return (
    <div
      aria-live="polite"
      className="no-print fixed bottom-5 right-5 z-50 flex w-full max-w-sm flex-col gap-2.5 px-4 sm:px-0"
    >
      <AnimatePresence>
        {toasts.map((toast) => {
          const isSuccess = toast.type === "success";
          const isError = toast.type === "error";
          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.18 }}
              className={`flex items-start gap-3 rounded-xl border bg-white p-3.5 shadow-lg ${
                isError
                  ? "border-red-200"
                  : isSuccess
                  ? "border-[#cfe3d4]"
                  : "border-[#dce2d0]"
              }`}
            >
              <div className="mt-0.5 shrink-0">
                {isSuccess && <CheckCircle2 className="h-4.5 w-4.5 text-[#5E9E26]" />}
                {isError && <AlertCircle className="h-4.5 w-4.5 text-red-600" />}
                {!isSuccess && !isError && <Info className="h-4.5 w-4.5 text-[#0F260C]" />}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-[#0F1F0D]">{toast.title}</p>
                {toast.description && (
                  <p className="mt-0.5 text-xs text-[#5E6A5A] leading-relaxed">
                    {toast.description}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => onDismiss(toast.id)}
                className="shrink-0 rounded-md p-0.5 text-[#5E6A5A] hover:bg-[#f1f3ec] hover:text-[#0F1F0D]"
                aria-label="Dismiss notification"
              >
                <X className="h-4 w-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
