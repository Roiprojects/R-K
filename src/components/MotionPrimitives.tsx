"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/currency";

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function EditorialReveal({
  children,
  delay = 0,
  y = 24,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.72, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ImageMaskReveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.04 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.85, delay, ease: LUXURY_EASE }}
      className={cn("overflow-hidden", className)}
    >
      {children}
    </motion.div>
  );
}

export function CircularCTA({
  href,
  label,
  variant = "light",
  className,
}: {
  href: string;
  label: string;
  variant?: "light" | "dark";
  className?: string;
}) {
  const isLight = variant === "light";
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-4 text-xs uppercase tracking-[0.22em] transition-colors duration-300",
        isLight
          ? "text-[#FAF8F5] hover:text-[#D4BE8C]"
          : "text-[#191511] hover:text-[#B69A60]",
        className
      )}
    >
      <span
        className={cn(
          "relative flex h-12 w-12 items-center justify-center rounded-full border transition-all duration-300 group-hover:scale-105",
          isLight
            ? "border-[#D4BE8C]/60 group-hover:border-[#D4BE8C] group-hover:bg-[#D4BE8C]/10"
            : "border-[#191511]/35 group-hover:border-[#B69A60] group-hover:bg-[#B69A60]/10"
        )}
      >
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
      </span>
      <span className="transition-transform duration-300 group-hover:translate-x-1">
        {label}
      </span>
    </Link>
  );
}

export function LuxuryMarquee({ items }: { items: string[] }) {
  const repeated = [...items, ...items, ...items, ...items];
  return (
    <div
      className="relative overflow-hidden border-y border-[#D4BE8C]/20 bg-[#191919] py-4 select-none"
      aria-label="R & K ATELIER brand pillars"
    >
      <div className="animate-rk-marquee items-center gap-10">
        {repeated.map((text, idx) => (
          <span
            key={idx}
            className="inline-flex items-center gap-10 text-[11px] uppercase tracking-[0.28em] text-[#D4BE8C]/85"
          >
            <span>{text}</span>
            <span className="h-px w-6 bg-[#B69A60]/40" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}
