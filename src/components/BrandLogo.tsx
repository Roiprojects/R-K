import React, { useId } from "react";
import { cn } from "@/lib/currency";

interface BrandLogoProps {
  variant?: "light" | "dark";
  showWordmark?: boolean;
  layout?: "inline" | "stacked";
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

/**
 * R & K ATELIER — Enhanced precision vector monogram faithfully recreating the
 * client's fluted metallic-gold RK crest with sweeping multi-arc circular frames
 * and engraved serif letterforms.
 */
export function BrandLogo({
  variant = "light",
  showWordmark = true,
  layout = "inline",
  size = "md",
  className,
}: BrandLogoProps) {
  const uid = useId().replace(/:/g, "");
  const isLight = variant === "light";
  const mainGradId = `rk-gold-${uid}`;
  const highlightGradId = `rk-hi-${uid}`;

  const iconSizes = {
    sm: "h-9 w-9",
    md: "h-11 w-11",
    lg: "h-16 w-16",
    xl: "h-24 w-24",
  };

  const wordmarkSizes = {
    sm: "text-[11px] tracking-[0.28em]",
    md: "text-xs tracking-[0.34em]",
    lg: "text-sm tracking-[0.38em]",
    xl: "text-lg tracking-[0.42em]",
  };

  return (
    <span
      className={cn(
        "group inline-flex items-center select-none",
        layout === "stacked" ? "flex-col gap-2.5 text-center" : "gap-3",
        className
      )}
    >
      <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn(
          iconSizes[size],
          "shrink-0 transition-transform duration-500 ease-out group-hover:scale-[1.05]"
        )}
        aria-hidden="true"
      >
        <defs>
          {/* Lustrous champagne-gold metallic gradient (tuned for contrast on dark & light) */}
          <linearGradient
            id={mainGradId}
            x1="16"
            y1="14"
            x2="104"
            y2="106"
            gradientUnits="userSpaceOnUse"
          >
            {isLight ? (
              <>
                <stop offset="0%" stopColor="#B8934A" />
                <stop offset="28%" stopColor="#F5E7C0" />
                <stop offset="52%" stopColor="#D4B572" />
                <stop offset="76%" stopColor="#EFE0B4" />
                <stop offset="100%" stopColor="#9A7634" />
              </>
            ) : (
              <>
                <stop offset="0%" stopColor="#6D5122" />
                <stop offset="28%" stopColor="#C4A259" />
                <stop offset="52%" stopColor="#8C6A2E" />
                <stop offset="76%" stopColor="#D6B975" />
                <stop offset="100%" stopColor="#5C421A" />
              </>
            )}
          </linearGradient>

          <linearGradient
            id={highlightGradId}
            x1="60"
            y1="10"
            x2="60"
            y2="110"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor={isLight ? "#FFF5D6" : "#DFC484"} />
            <stop offset="50%" stopColor={isLight ? "#C8A45B" : "#9E7C3B"} />
            <stop offset="100%" stopColor={isLight ? "#8F6D2F" : "#62471B"} />
          </linearGradient>
        </defs>

        {/* Sweeping Multi-Arc Calligraphic Circular Frame (Top, Left, Bottom, Right) */}
        {/* Outer left-to-top sweeping arc */}
        <path
          d="M27 89C16.5 76 14 57 20.5 40.5C27.5 22.5 45.5 11.5 65 13C81.5 14.2 95.5 24 102 39"
          stroke={`url(#${mainGradId})`}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Inner crescent echo arcs on left & top */}
        <path
          d="M24 81C18.2 69 18 54 24 41.5C30.5 27.5 44.5 17.5 61 16.5"
          stroke={`url(#${highlightGradId})`}
          strokeWidth="0.85"
          strokeOpacity="0.85"
          strokeLinecap="round"
        />
        <path
          d="M27.5 75C22.8 65 22.8 53 27.5 43"
          stroke={`url(#${highlightGradId})`}
          strokeWidth="0.65"
          strokeOpacity="0.65"
          strokeLinecap="round"
        />
        {/* Top-right delicate arc */}
        <path
          d="M66 14.5C80.5 16.5 92.5 26 98.5 39.5"
          stroke={`url(#${highlightGradId})`}
          strokeWidth="0.8"
          strokeOpacity="0.75"
          strokeLinecap="round"
        />
        {/* Bottom-left to bottom-right sweeping arc */}
        <path
          d="M29.5 92.5C39.5 103 55 108 70.5 105.5C80 104 88 99.5 94 93"
          stroke={`url(#${mainGradId})`}
          strokeWidth="1.45"
          strokeLinecap="round"
        />
        <path
          d="M34 94.5C43.5 102.5 56.5 106 69.5 103.5"
          stroke={`url(#${highlightGradId})`}
          strokeWidth="0.8"
          strokeOpacity="0.8"
          strokeLinecap="round"
        />
        {/* Lower-right accent arcs */}
        <path
          d="M103.5 71.5C101.5 79.5 97.5 86.5 92 92"
          stroke={`url(#${mainGradId})`}
          strokeWidth="1.15"
          strokeLinecap="round"
        />
        <path
          d="M100.5 73C99 79.5 95.5 85.5 91 90"
          stroke={`url(#${highlightGradId})`}
          strokeWidth="0.7"
          strokeOpacity="0.7"
          strokeLinecap="round"
        />

        {/* === LETTER R (Fluted Engraved Didone Serif with Sweeping Curved Tail) === */}
        {/* R Vertical Stem (outer frame + engraved inline flutes) */}
        <path
          d="M27 31H41M27 89H41"
          stroke={`url(#${mainGradId})`}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M31.5 31V89M36.5 31V89"
          stroke={`url(#${mainGradId})`}
          strokeWidth="1.7"
        />
        {/* Inline engraved flutes inside R stem */}
        <path
          d="M34 32.5V87.5"
          stroke={`url(#${highlightGradId})`}
          strokeWidth="0.8"
          strokeOpacity="0.85"
        />

        {/* R Bowl (graceful double-line curved bowl) */}
        <path
          d="M36.5 31.5H49.5C59 31.5 64 37 64 45.5C64 54.2 58.2 59.5 48.2 60H36.5"
          stroke={`url(#${mainGradId})`}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M47.5 34C55.2 34 59.8 38.4 59.8 45.5C59.8 52.5 55 57.2 47.2 57.5"
          stroke={`url(#${highlightGradId})`}
          strokeWidth="0.9"
          strokeOpacity="0.8"
        />

        {/* R Sweeping Fluted Curved Leg extending smoothly under K */}
        <path
          d="M45.5 59.8C53.5 61.5 57 73 63.5 84.5C69.5 95 79.5 99.5 87 95.5C89.5 94 91 91.8 91.5 89.5"
          stroke={`url(#${mainGradId})`}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M49.5 60.5C56 64 59.2 74.5 65.5 84.8C70.5 93 78.2 96.5 84.5 94.8"
          stroke={`url(#${highlightGradId})`}
          strokeWidth="1"
          strokeOpacity="0.85"
          strokeLinecap="round"
        />
        <path
          d="M52.5 62C58 66.5 61 75.5 66.8 84.5"
          stroke={`url(#${highlightGradId})`}
          strokeWidth="0.65"
          strokeOpacity="0.7"
          strokeLinecap="round"
        />

        {/* === LETTER K (Fluted Engraved Didone Serif) === */}
        {/* K Vertical Stem + Serifs */}
        <path
          d="M65.5 31H78.5M65.5 89H78.5"
          stroke={`url(#${mainGradId})`}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M69.5 31V89M74.5 31V89"
          stroke={`url(#${mainGradId})`}
          strokeWidth="1.7"
        />
        {/* Inline engraved flute inside K stem */}
        <path
          d="M72 32.5V87.5"
          stroke={`url(#${highlightGradId})`}
          strokeWidth="0.8"
          strokeOpacity="0.85"
        />

        {/* K Upper Hairline Diagonal + Top Serif */}
        <path
          d="M74.5 60.5L96.5 31.5"
          stroke={`url(#${mainGradId})`}
          strokeWidth="1.65"
          strokeLinecap="round"
        />
        <path
          d="M91.5 31H103"
          stroke={`url(#${mainGradId})`}
          strokeWidth="1.45"
          strokeLinecap="round"
        />

        {/* K Lower Fluted Diagonal with Sculpted Terminal Flare */}
        <path
          d="M79 55.5C85.5 64 92 76.5 98.5 84.5C101.2 87.8 104 89 107.2 88.6"
          stroke={`url(#${mainGradId})`}
          strokeWidth="2.3"
          strokeLinecap="round"
        />
        <path
          d="M76.8 58C83 66 89.2 77.5 95.8 85.2C98.8 88.6 102.2 89.6 106 89"
          stroke={`url(#${highlightGradId})`}
          strokeWidth="1.15"
          strokeOpacity="0.9"
          strokeLinecap="round"
        />
        <path
          d="M81.2 57.5C86.8 65 92.5 75.8 98.2 82.8"
          stroke={`url(#${highlightGradId})`}
          strokeWidth="0.7"
          strokeOpacity="0.7"
          strokeLinecap="round"
        />
      </svg>

      {showWordmark && (
        <span className={cn("flex flex-col leading-none", layout === "stacked" && "items-center")}>
          <span
            className={cn(
              "font-display uppercase font-normal whitespace-nowrap transition-colors duration-300",
              wordmarkSizes[size],
              isLight
                ? "gold-gradient-text"
                : "text-[#6D5122] group-hover:text-[#9A7634]"
            )}
          >
            R&amp;K ATELIER
          </span>
        </span>
      )}
    </span>
  );
}
