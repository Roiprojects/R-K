"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useShopStore } from "@/store/useShopStore";
import { formatPrice } from "@/lib/currency";

export default function AccountWishlistPage() {
  const { wishlist, removeFromWishlist, addToCart } = useShopStore();

  return (
    <div className="bg-white border border-[#E5DFD5] p-6 sm:p-8">
      <h2 className="font-display text-2xl border-b border-[#E5DFD5] pb-4 mb-6">
        My Saved Pieces
      </h2>
      {wishlist.length === 0 ? (
        <p className="text-sm text-[#5C534A]">
          No saved pieces yet.{" "}
          <Link href="/shop" className="underline text-[#191511]">
            Explore the catalogue
          </Link>
          .
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishlist.map((item) => (
            <div key={item.productId} className="border border-[#E5DFD5] p-4 space-y-3">
              <div className="relative aspect-[3/4] bg-[#F3F0E9]">
                <Image src={item.image} alt={item.name} fill sizes="240px" className="object-cover" />
              </div>
              <Link href={`/product/${item.slug}`} className="font-display text-lg block">
                {item.name}
              </Link>
              <p className="text-sm font-medium">{formatPrice(item.priceCents)}</p>
              <div className="flex gap-2">
                {item.defaultVariantId && (item.defaultStock ?? 0) > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      addToCart({
                        productId: item.productId,
                        variantId: item.defaultVariantId!,
                        slug: item.slug,
                        name: item.name,
                        image: item.image,
                        colorName: item.defaultColorName || "Standard",
                        size: item.defaultSize || "One Size",
                        priceCents: item.priceCents,
                        quantity: 1,
                        maxStock: item.defaultStock!,
                      });
                      removeFromWishlist(item.productId);
                    }}
                    className="flex-1 bg-[#0B0B0B] py-2 text-[10px] uppercase tracking-[0.18em] text-[#FAF8F5]"
                  >
                    Move to Bag
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => removeFromWishlist(item.productId)}
                  className="border border-[#E5DFD5] px-3 py-2 text-[10px] uppercase tracking-[0.18em]"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
