import React from "react";
import { cn } from "@/lib/currency";

interface BrandLogoProps {
  variant?: "light" | "dark";
  showWordmark?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

/**
 * R & K ATELIER interlocking RK monogram (temporary vector asset crafted to
 * preserve the proportions and elegance of the supplied brand reference until
 * the client's master SVG logo is provided).
 */
export function BrandLogo({
  variant = "light",
  showWordmark = true,
  size = "md",
  className,
}: BrandLogoProps) {
  const monogramColor = variant === "light" ? "#D4BE8C" : "#191511";
  const accentColor = variant === "light" ? "#B69A60" : "#B69A60";
  const textColor = variant === "light" ? "text-[#FAF8F5]" : "text-[#191511]";

  const iconSizes = {
    sm: "h-7 w-7",
    md: "h-9 w-9",
    lg: "h-12 w-12",
  };

  const textSizes = {
    sm: "text-[11px] tracking-[0.28em]",
    md: "text-xs tracking-[0.32em]",
    lg: "text-sm tracking-[0.36em]",
  };

  return (
    <span className={cn("inline-flex items-center gap-3 select-none", className)}>
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn(iconSizes[size], "shrink-0")}
        aria-hidden="true"
      >
        {/* Subtle circular gold framing ring */}
        <circle
          cx="32"
          cy="32"
          r="29.5"
          stroke={accentColor}
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        {/* Interlocking Serif R */}
        <path
          d="M15 47V17H27.5C33.4 17 36.8 19.9 36.8 24.7C36.8 29.1 33.8 31.8 29.2 32.5L38 47M15 32.6H26.4"
          stroke={monogramColor}
          strokeWidth="2.1"
          strokeLinecap="square"
        />
        {/* Interlocking Serif K */}
        <path
          d="M35.5 17V47M49.5 17L35.8 32.4L50.5 47"
          stroke={monogramColor}
          strokeWidth="2.1"
          strokeLinecap="square"
        />
        {/* Fine serif ticks */}
        <path
          d="M12.5 17H17.5M12.5 47H17.5M33 17H38M33 47H38M47 17H51.5M47.5 47H52"
          stroke={accentColor}
          strokeWidth="1.2"
        />
      </svg>
      {showWordmark && (
        <span
          className={cn(
            "font-display uppercase font-normal whitespace-nowrap",
            textSizes[size],
            textColor
          )}
        >
          R &amp; K ATELIER
        </span>
      )}
    </span>
  );
}
