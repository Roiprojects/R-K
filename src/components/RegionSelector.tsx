"use client";

import React, { useState, useEffect, useRef } from "react";
import { Globe, Check, ChevronDown } from "lucide-react";
import { useLocaleStore } from "@/store/useLocaleStore";
import { cn } from "@/lib/currency";

export function RegionSelector({
  isDarkHeader = false,
  align = "right",
}: {
  isDarkHeader?: boolean;
  align?: "left" | "right";
}) {
  const { regions, activeCountryCode, setRegions, setCountryCode, getActiveRegion } =
    useLocaleStore();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    fetch("/api/regions")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data.regions) && data.regions.length > 0) {
          setRegions(data.regions);
        }
      })
      .catch(() => {});
  }, [setRegions]);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener("mousedown", onClick);
    return () => window.removeEventListener("mousedown", onClick);
  }, [open]);

  const active = mounted ? getActiveRegion() : regions[0];

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Select country, language, and currency"
        className={cn(
          "inline-flex items-center gap-1.5 border px-2.5 py-1.5 text-[10px] uppercase tracking-[0.16em] transition-colors whitespace-nowrap",
          isDarkHeader
            ? "border-[#D4BE8C]/40 text-[#FAF8F5] hover:border-[#D4BE8C] hover:text-[#D4BE8C]"
            : "border-[#E5DFD5] bg-white text-[#191511] hover:border-[#B69A60]"
        )}
      >
        <Globe className="h-3.5 w-3.5 text-[#B69A60]" />
        <span>
          {active.countryCode} · {active.currencySymbol} {active.currencyCode}
        </span>
        <ChevronDown className="h-3 w-3 opacity-65" />
      </button>

      {open && (
        <div
          className={cn(
            "absolute mt-2 w-72 border border-[#E5DFD5] bg-[#FAF8F5] text-[#191511] shadow-2xl z-50",
            align === "left" ? "left-0" : "right-0"
          )}
        >
          <div className="border-b border-[#E5DFD5] bg-white px-4 py-3">
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#B69A60] font-semibold">
              Country · Language · Currency
            </p>
            <p className="text-[11px] text-[#5C534A] mt-0.5">
              Prices convert instantly across the entire boutique.
            </p>
          </div>
          <div
            data-lenis-prevent
            onWheel={(e) => e.stopPropagation()}
            className="max-h-72 overflow-y-auto overscroll-contain divide-y divide-[#E5DFD5]/60"
          >
            {regions.map((r) => {
              const selected = r.countryCode === activeCountryCode;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => {
                    setCountryCode(r.countryCode);
                    setOpen(false);
                  }}
                  className={cn(
                    "w-full flex items-center justify-between px-4 py-2.5 text-left text-xs transition-colors",
                    selected ? "bg-[#0B0B0B] text-[#FAF8F5]" : "hover:bg-white"
                  )}
                >
                  <div>
                    <p className="font-medium">
                      {r.countryName} ({r.countryCode})
                    </p>
                    <p
                      className={cn(
                        "text-[10px]",
                        selected ? "text-[#D4BE8C]" : "text-[#5C534A]"
                      )}
                    >
                      {r.languageLabel}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={cn(
                        "font-mono text-[11px]",
                        selected ? "text-[#D4BE8C]" : "text-[#191511]"
                      )}
                    >
                      {r.currencySymbol} {r.currencyCode}
                    </span>
                    {selected && <Check className="h-3.5 w-3.5 text-[#D4BE8C]" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
