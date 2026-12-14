"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useShopStore } from "@/store/useShopStore";
import { PriceDisplay } from "@/components/PriceDisplay";

export default function WishlistPage() {
  const { wishlist, removeFromWishlist, addToCart } = useShopStore();

  const handleMoveToCart = (item: (typeof wishlist)[number]) => {
    if (!item.defaultVariantId || !item.defaultStock) return;
    addToCart({
      productId: item.productId,
      variantId: item.defaultVariantId,
      slug: item.slug,
      name: item.name,
      image: item.image,
      colorName: item.defaultColorName || "Standard",
      size: item.defaultSize || "One Size",
      priceCents: item.priceCents,
      quantity: 1,
      maxStock: item.defaultStock,
    });
    removeFromWishlist(item.productId);
  };

  return (
    <div className="bg-[#FAF8F5] pt-28 sm:pt-32 pb-24 min-h-screen">
      <div className="border-b border-[#E5DFD5] bg-white py-12">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <p className="eyebrow text-[#B69A60]">Personal Curation</p>
          <h1 className="heading-editorial mt-2 text-[#191511]">My Wishlist</h1>
          <p className="mt-2 text-sm text-[#5C534A]">
            {wishlist.length} saved {wishlist.length === 1 ? "piece" : "pieces"}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12 pt-12">
        {wishlist.length === 0 ? (
          <div className="border border-[#E5DFD5] bg-white p-16 text-center">
            <Heart className="h-10 w-10 text-[#A79B8B] mx-auto stroke-[1.2]" />
            <h2 className="font-display text-2xl mt-4">Your wishlist is empty</h2>
            <p className="mt-2 text-sm text-[#5C534A] max-w-md mx-auto">
              Save pieces you admire while browsing to revisit or move effortlessly into
              your shopping bag.
            </p>
            <Link
              href="/shop"
              className="mt-6 inline-flex items-center gap-2 bg-[#0B0B0B] px-7 py-3.5 text-xs uppercase tracking-[0.22em] text-[#FAF8F5] hover:bg-[#302018]"
            >
              Explore Catalogue <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {wishlist.map((item) => (
              <div
                key={item.productId}
                className="border border-[#E5DFD5] bg-white flex flex-col justify-between"
              >
                <Link href={`/product/${item.slug}`} className="block">
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F3F0E9]">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-lg text-[#191511] hover:text-[#B69A60]">
                      {item.name}
                    </h3>
                    {item.subtitle && (
                      <p className="text-xs text-[#5C534A] mt-1 line-clamp-1">
                        {item.subtitle}
                      </p>
                    )}
                    <p className="text-sm font-medium mt-2">
                      <PriceDisplay cents={item.priceCents} />
                    </p>
                  </div>
                </Link>

                <div className="px-5 pb-5 flex items-center gap-2">
                  {item.defaultVariantId && (item.defaultStock ?? 0) > 0 ? (
                    <button
                      type="button"
                      onClick={() => handleMoveToCart(item)}
                      className="flex-1 inline-flex items-center justify-center gap-2 bg-[#0B0B0B] py-2.5 text-[10px] uppercase tracking-[0.2em] text-[#FAF8F5] hover:bg-[#302018] transition-colors"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" /> Move to Bag
                    </button>
                  ) : (
                    <Link
                      href={`/product/${item.slug}`}
                      className="flex-1 text-center border border-[#191511] py-2.5 text-[10px] uppercase tracking-[0.2em]"
                    >
                      Select Options
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={() => removeFromWishlist(item.productId)}
                    aria-label={`Remove ${item.name}`}
                    className="border border-[#E5DFD5] p-2.5 text-[#5C534A] hover:text-[#191511] hover:border-[#191511]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
