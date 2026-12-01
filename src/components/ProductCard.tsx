"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, Plus } from "lucide-react";
import { formatPrice, cn } from "@/lib/currency";
import { useShopStore } from "@/store/useShopStore";

export interface ProductCardData {
  id: string;
  name: string;
  slug: string;
  subtitle?: string | null;
  priceCents: number;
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
    <article className="group flex flex-col">
      <div
        className={cn(
          "relative aspect-[3/4] w-full overflow-hidden",
          isLight ? "bg-[#F3F0E9] border border-[#E5DFD5]/70" : "bg-[#191919]"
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
                "object-cover transition-all duration-700 ease-out group-hover:scale-[1.04]",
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
              className="object-cover opacity-0 transition-all duration-700 ease-out group-hover:scale-[1.04] group-hover:opacity-100"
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
        <button
          type="button"
          onClick={handleWishlist}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className={cn(
            "absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-xs transition-all duration-200",
            saved
              ? "bg-[#0B0B0B] text-[#D4BE8C]"
              : "bg-white/85 text-[#191511] hover:bg-[#0B0B0B] hover:text-[#D4BE8C]"
          )}
        >
          <Heart className={cn("h-4 w-4 stroke-[1.5]", saved && "fill-current")} />
        </button>

        {/* Restrained Quick-Add Bar on Hover */}
        {totalStock > 0 && (
          <button
            type="button"
            onClick={handleQuickAdd}
            className="absolute bottom-3 left-3 right-3 flex items-center justify-center gap-2 bg-[#0B0B0B]/92 py-2.5 text-[10px] uppercase tracking-[0.22em] text-[#FAF8F5] opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 focus-visible:opacity-100 focus-visible:translate-y-0 hover:bg-[#302018]"
          >
            <Plus className="h-3.5 w-3.5 text-[#D4BE8C]" /> Quick Add
          </button>
        )}
      </div>

      {/* Product Meta */}
      <div className="pt-4 flex flex-col gap-1.5">
        <div className="flex items-start justify-between gap-3">
          <Link
            href={`/product/${product.slug}`}
            className={cn(
              "font-display text-lg leading-snug transition-colors",
              isLight
                ? "text-[#191511] group-hover:text-[#B69A60]"
                : "text-[#FAF8F5] group-hover:text-[#D4BE8C]"
            )}
          >
            {product.name}
          </Link>
          <span
            className={cn(
              "text-sm font-medium shrink-0 pt-0.5",
              isLight ? "text-[#191511]" : "text-[#D4BE8C]"
            )}
          >
            {formatPrice(product.priceCents)}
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
                className="h-3 w-3 rounded-full border border-[#191511]/20"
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
    </article>
  );
}
