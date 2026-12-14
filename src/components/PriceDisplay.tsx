"use client";

import React, { useState, useEffect } from "react";
import { useLocaleStore } from "@/store/useLocaleStore";
import { formatPrice } from "@/lib/currency";

export function PriceDisplay({
  cents,
  overrides,
  className,
}: {
  cents: number;
  overrides?: Record<string, number>;
  className?: string;
}) {
  const [mounted, setMounted] = useState(false);
  const activeCountryCode = useLocaleStore((s) => s.activeCountryCode);
  const regions = useLocaleStore((s) => s.regions);
  const formatRegionalPrice = useLocaleStore((s) => s.formatRegionalPrice);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Re-evaluate cleanly when mounted, country changes, or admin updates rates
  void activeCountryCode;
  void regions;

  const formatted = mounted
    ? formatRegionalPrice(cents, overrides)
    : formatPrice(cents);

  return <span className={className}>{formatted}</span>;
}
