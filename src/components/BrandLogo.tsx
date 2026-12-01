import React from "react";
import { cn } from "@/lib/currency";

interface BrandLogoProps {
  variant?: "light" | "dark";
  showWordmark?: boolean;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

/**
 * R & K ATELIER — Bespoke sculptural interlocking RK serif crest emblem.
 * High-contrast Didone letterforms with brushed champagne-gold metallic gradient.
 */
export function BrandLogo({
  variant = "light",
  showWordmark = true,
  size = "md",
  className,
}: BrandLogoProps) {
  const isLight = variant === "light";
  const gradId = isLight ? "rk-gold-light" : "rk-gold-dark";

  const iconSizes = {
    sm: "h-8 w-8",
    md: "h-10 w-10",
    lg: "h-14 w-14",
    xl: "h-20 w-20",
  };

  const wordmarkSizes = {
    sm: "text-[11px] tracking-[0.28em]",
    md: "text-xs tracking-[0.34em]",
    lg: "text-sm tracking-[0.38em]",
    xl: "text-base tracking-[0.42em]",
  };

  return (
    <span className={cn("group inline-flex items-center gap-3 select-none", className)}>
      <svg
        viewBox="0 0 80 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn(
          iconSizes[size],
          "shrink-0 transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        )}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="rk-gold-light" x1="8" y1="8" x2="72" y2="72" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F3E5C3" />
            <stop offset="48%" stopColor="#D4BE8C" />
            <stop offset="100%" stopColor="#A6874B" />
          </linearGradient>
          <linearGradient id="rk-gold-dark" x1="8" y1="8" x2="72" y2="72" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2A2018" />
            <stop offset="55%" stopColor="#191511" />
            <stop offset="100%" stopColor="#7A6135" />
          </linearGradient>
        </defs>

        {/* Outer fine atelier medallion ring */}
        <circle
          cx="40"
          cy="40"
          r="37.5"
          stroke={`url(#${gradId})`}
          strokeWidth="1.15"
          strokeOpacity={isLight ? "0.75" : "0.65"}
        />
        {/* Inner hairline ring */}
        <circle
          cx="40"
          cy="40"
          r="33.5"
          stroke="#B69A60"
          strokeWidth="0.6"
          strokeOpacity="0.45"
        />

        {/* Top & Bottom subtle diamond accents */}
        <path d="M40 4.5L41.8 6.5L40 8.5L38.2 6.5Z" fill="#B69A60" />
        <path d="M40 71.5L41.8 73.5L40 75.5L38.2 73.5Z" fill="#B69A60" />

        {/* High-contrast Didone Serif R (thick stem + graceful bowl + sweeping leg) */}
        <path
          d="M21 56V24H33.5C39.8 24 43.4 27.2 43.4 32.3C43.4 36.8 40.3 39.8 35.4 40.7L44.2 56"
          stroke={`url(#${gradId})`}
          strokeWidth="3.1"
          strokeLinecap="butt"
          strokeLinejoin="miter"
        />
        <path
          d="M21 40.6H33.2"
          stroke={`url(#${gradId})`}
          strokeWidth="1.5"
        />
        {/* R Serifs */}
        <path
          d="M17.2 24H25.2M17.2 56H25.2"
          stroke={`url(#${gradId})`}
          strokeWidth="1.35"
        />

        {/* Interlocking High-contrast Serif K */}
        <path
          d="M44.5 24V56"
          stroke={`url(#${gradId})`}
          strokeWidth="2.9"
        />
        <path
          d="M60.2 24L44.8 40.4L61.4 56"
          stroke={`url(#${gradId})`}
          strokeWidth="2.3"
          strokeLinecap="butt"
          strokeLinejoin="miter"
        />
        {/* K Serifs */}
        <path
          d="M40.8 24H48.2M40.8 56H48.2M56.5 24H63.5M57.2 56H64.4"
          stroke={`url(#${gradId})`}
          strokeWidth="1.35"
        />
      </svg>

      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              "font-display uppercase font-medium whitespace-nowrap transition-colors duration-300",
              wordmarkSizes[size],
              isLight
                ? "text-[#FAF8F5] group-hover:text-[#D4BE8C]"
                : "text-[#191511] group-hover:text-[#9E7F43]"
            )}
          >
            R &amp; K ATELIER
          </span>
          <span
            className={cn(
              "mt-1 text-[8px] uppercase tracking-[0.38em] whitespace-nowrap",
              isLight ? "text-[#D4BE8C]/75" : "text-[#B69A60]"
            )}
          >
            MAISON DE LUXE
          </span>
        </span>
      )}
    </span>
  );
}
