"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, Plus } from "lucide-react";
import { cn } from "@/lib/currency";
import { useShopStore } from "@/store/useShopStore";
import { PriceDisplay } from "./PriceDisplay";

export interface ProductCardData {
  id: string;
  name: string;
  slug: string;
  subtitle?: string | null;
  priceCents: number;
  priceOverrides?: Record<string, number>;
  isNewArrival?: boolean;
  isBestseller?: boolean;
  category?: { name: string; fullPath?: string };
  images: { url: string; alt: string; isHover?: boolean }[];
  variants: {
    id: string;
    colorName: string;
    colorHex: string;
    size: string;
    stock: number;
    priceCents?: number | null;
  }[];
}

export function ProductCard({
  product,
  theme = "light",
}: {
  product: ProductCardData;
  theme?: "light" | "dark";
}) {
  const { toggleWishlist, isInWishlist, addToCart } = useShopStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const primaryImage = product.images.find((i) => !i.isHover) || product.images[0];
  const hoverImage = product.images.find((i) => i.isHover) || product.images[1];

  const totalStock = product.variants.reduce((acc, v) => acc + v.stock, 0);
  const firstAvailableVariant =
    product.variants.find((v) => v.stock > 0) || product.variants[0];

  const uniqueColors = Array.from(
    new Map(product.variants.map((v) => [v.colorName, v.colorHex])).entries()
  );

  const saved = mounted ? isInWishlist(product.id) : false;

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: primaryImage?.url || "/images/prod-handbag.jpg",
      priceCents: product.priceCents,
      subtitle: product.subtitle,
      defaultVariantId: firstAvailableVariant?.id,
      defaultColorName: firstAvailableVariant?.colorName,
      defaultSize: firstAvailableVariant?.size,
      defaultStock: firstAvailableVariant?.stock,
    });
  };

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!firstAvailableVariant || firstAvailableVariant.stock <= 0) return;
    addToCart({
      productId: product.id,
      variantId: firstAvailableVariant.id,
      slug: product.slug,
      name: product.name,
      image: primaryImage?.url || "/images/prod-handbag.jpg",
      colorName: firstAvailableVariant.colorName,
      size: firstAvailableVariant.size,
      priceCents: firstAvailableVariant.priceCents ?? product.priceCents,
      quantity: 1,
      maxStock: firstAvailableVariant.stock,
    });
  };

  const isLight = theme === "light";

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col"
    >
      <div
        className={cn(
          "editorial-frame relative aspect-[3/4] w-full overflow-hidden transition-shadow duration-500",
          isLight
            ? "bg-[#F3F0E9] border border-[#E5DFD5]/80 group-hover:shadow-[0_18px_40px_-24px_rgba(25,21,17,0.22)]"
            : "bg-[#191919] border border-[#FAF8F5]/10"
        )}
      >
        <Link href={`/product/${product.slug}`} className="block h-full w-full">
          {primaryImage && (
            <Image
              src={primaryImage.url}
              alt={primaryImage.alt || product.name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className={cn(
                "object-cover transition-all duration-700 ease-out group-hover:scale-[1.06]",
                hoverImage && "group-hover:opacity-0"
              )}
            />
          )}
          {hoverImage && (
            <Image
              src={hoverImage.url}
              alt={hoverImage.alt || `${product.name} alternate view`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover opacity-0 transition-all duration-700 ease-out group-hover:scale-[1.06] group-hover:opacity-100"
            />
          )}
        </Link>

        {/* Minimal Status Indicator */}
        {totalStock === 0 && (
          <span className="absolute top-3 left-3 bg-[#0B0B0B]/85 px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-[#FAF8F5]">
            Unavailable
          </span>
        )}

        {/* Wishlist Control */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.88 }}
          onClick={handleWishlist}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className={cn(
            "absolute top-3 right-3 z-20 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-xs transition-all duration-200",
            saved
              ? "bg-[#0B0B0B] text-[#D4BE8C]"
              : "bg-white/90 text-[#191511] hover:bg-[#0B0B0B] hover:text-[#D4BE8C]"
          )}
        >
          <Heart className={cn("h-4 w-4 stroke-[1.5]", saved && "fill-current")} />
        </motion.button>

        {/* Restrained Quick-Add Bar on Hover */}
        {totalStock > 0 && (
          <button
            type="button"
            onClick={handleQuickAdd}
            className="absolute bottom-3 left-3 right-3 z-20 flex items-center justify-center gap-2 bg-[#0B0B0B]/94 py-3 text-[10px] uppercase tracking-[0.24em] text-[#FAF8F5] opacity-0 translate-y-3 transition-all duration-350 ease-out group-hover:opacity-100 group-hover:translate-y-0 focus-visible:opacity-100 focus-visible:translate-y-0 hover:bg-[#302018]"
          >
            <Plus className="h-3.5 w-3.5 text-[#D4BE8C]" /> Quick Add to Bag
          </button>
        )}
      </div>

      {/* Product Meta */}
      <div className="pt-4 flex flex-col gap-1.5">
        <div className="flex items-start justify-between gap-3">
          <Link
            href={`/product/${product.slug}`}
            className={cn(
              "font-display text-lg leading-snug transition-colors duration-300",
              isLight
                ? "text-[#191511] group-hover:text-[#9E7F43]"
                : "text-[#FAF8F5] group-hover:text-[#D4BE8C]"
            )}
          >
            {product.name}
          </Link>
          <span
            className={cn(
              "text-sm font-medium shrink-0 pt-0.5 tracking-wide",
              isLight ? "text-[#191511]" : "text-[#D4BE8C]"
            )}
          >
            <PriceDisplay cents={product.priceCents} overrides={product.priceOverrides} />
          </span>
        </div>

        {product.subtitle && (
          <p
            className={cn(
              "text-xs line-clamp-1",
              isLight ? "text-[#5C534A]" : "text-[#A79B8B]"
            )}
          >
            {product.subtitle}
          </p>
        )}

        {/* Colour Swatches */}
        {uniqueColors.length > 0 && (
          <div className="flex items-center gap-1.5 pt-1">
            {uniqueColors.map(([colorName, hex]) => (
              <span
                key={colorName}
                title={colorName}
                className="h-3 w-3 rounded-full border border-[#191511]/25 transition-transform duration-200 group-hover:scale-110"
                style={{ backgroundColor: hex }}
              />
            ))}
            {product.variants.length > 1 && (
              <span
                className={cn(
                  "text-[10px] uppercase tracking-[0.14em] ml-1",
                  isLight ? "text-[#5C534A]" : "text-[#A79B8B]"
                )}
              >
                {product.variants.length} options
              </span>
            )}
          </div>
        )}
      </div>
    </motion.article>
  );
}
