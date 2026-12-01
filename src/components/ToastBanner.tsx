"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { useShopStore } from "@/store/useShopStore";

export function ToastBanner() {
  const { toastMessage, clearToast } = useShopStore();

  return (
    <AnimatePresence>
      {toastMessage && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3 border border-[#D4BE8C]/40 bg-[#0B0B0B] px-5 py-3.5 text-xs tracking-wide text-[#FAF8F5] shadow-2xl"
        >
          <Check className="h-4 w-4 text-[#D4BE8C] shrink-0" />
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={clearToast}
            aria-label="Dismiss notification"
            className="ml-2 text-[#A79B8B] hover:text-[#FAF8F5]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
