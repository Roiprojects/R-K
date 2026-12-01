"use client";

import React, { useRef, useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  AnimatePresence,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/currency";
import { BrandLogo } from "./BrandLogo";

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Hairline champagne-gold scroll progress indicator at the very top of the viewport.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-[#9E7F43] via-[#E7D5AD] to-[#B69A60] pointer-events-none"
    />
  );
}

/**
 * Brief, refined atelier silk-curtain entrance reveal shown once per session.
 * Respects prefers-reduced-motion and never blocks interaction once dismissed.
 */
export function AtelierPreloader() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;
    if (sessionStorage.getItem("rk_atelier_entered")) return;

    setVisible(true);
    sessionStorage.setItem("rk_atelier_entered", "1");
    const timer = setTimeout(() => setVisible(false), 1150);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.78, ease: LUXURY_EASE }}
          aria-hidden="true"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0B0B0B] text-[#FAF8F5] pointer-events-none"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.6, ease: LUXURY_EASE }}
            className="flex flex-col items-center gap-5"
          >
            <BrandLogo variant="light" size="xl" showWordmark={false} />
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.75, delay: 0.15, ease: LUXURY_EASE }}
              className="h-px w-28 origin-center bg-gradient-to-r from-transparent via-[#D4BE8C] to-transparent"
            />
            <p className="font-display text-sm uppercase tracking-[0.42em] text-[#D4BE8C]">
              R &amp; K ATELIER
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Masked editorial headline reveal — rises cleanly out of an overflow clip.
 */
export function MaskHeading({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <div className="overflow-hidden">
      <motion.div
        initial={{ y: "100%", opacity: 0 }}
        whileInView={{ y: "0%", opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, delay, ease: LUXURY_EASE }}
        className={className}
      >
        {children}
      </motion.div>
    </div>
  );
}

export function EditorialReveal({
  children,
  delay = 0,
  y = 26,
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
      transition={{ duration: 0.76, delay, ease: LUXURY_EASE }}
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
      initial={{ opacity: 0, clipPath: "inset(8% 0% 0% 0%)", scale: 1.04 }}
      whileInView={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)", scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.92, delay, ease: LUXURY_EASE }}
      className={cn("overflow-hidden", className)}
    >
      {children}
    </motion.div>
  );
}

/**
 * GPU-accelerated subtle vertical parallax editorial image frame.
 */
export function ParallaxImage({
  src,
  alt,
  sizes = "(max-width: 1024px) 100vw, 50vw",
  aspectClass = "aspect-[16/10]",
  className,
}: {
  src: string;
  alt: string;
  sizes?: string;
  aspectClass?: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);

  return (
    <div
      ref={ref}
      className={cn("relative w-full overflow-hidden bg-[#191919]", aspectClass, className)}
    >
      <motion.div style={{ y }} className="absolute -inset-y-[10%] inset-x-0">
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
      </motion.div>
    </div>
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
          : "text-[#191511] hover:text-[#9E7F43]",
        className
      )}
    >
      <span
        className={cn(
          "relative flex h-13 w-13 items-center justify-center rounded-full border transition-all duration-500 ease-out group-hover:scale-105",
          isLight
            ? "border-[#D4BE8C]/55 group-hover:border-[#D4BE8C] group-hover:bg-[#D4BE8C]/15"
            : "border-[#191511]/30 group-hover:border-[#B69A60] group-hover:bg-[#B69A60]/12"
        )}
      >
        <span
          aria-hidden="true"
          className="absolute inset-1 rounded-full border border-dashed border-[#B69A60]/0 transition-all duration-700 group-hover:border-[#B69A60]/50 group-hover:rotate-90"
        />
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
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
      className="relative overflow-hidden border-y border-[#D4BE8C]/25 bg-[#0F0E0D] py-4.5 select-none"
      aria-label="R & K ATELIER brand pillars"
    >
      <div className="animate-rk-marquee items-center gap-12">
        {repeated.map((text, idx) => (
          <span
            key={idx}
            className="inline-flex items-center gap-12 text-[11px] uppercase tracking-[0.3em] text-[#D4BE8C]/90"
          >
            <span>{text}</span>
            <span className="h-1.5 w-1.5 rotate-45 bg-[#B69A60]/60" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}
