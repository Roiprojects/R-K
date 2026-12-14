"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Plus, Minus, Trash2, ArrowRight, Tag, ShoppingBag } from "lucide-react";
import { useShopStore } from "@/store/useShopStore";
import { PriceDisplay } from "@/components/PriceDisplay";

export default function CartPage() {
  const { cart, updateQuantity, removeFromCart, couponCode, setCouponCode } = useShopStore();
  const [codeInput, setCodeInput] = useState(couponCode || "");
  const [discountCents, setDiscountCents] = useState(0);
  const [couponMessage, setCouponMessage] = useState<string | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);

  const subtotal = cart.reduce((sum, item) => sum + item.priceCents * item.quantity, 0);
  const estimatedShipping = subtotal === 0 ? 0 : subtotal >= 25000 ? 0 : 1800;
  const total = Math.max(0, subtotal - discountCents + estimatedShipping);

  const applyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError(null);
    setCouponMessage(null);
    try {
      const res = await fetch("/api/coupons/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: codeInput, subtotalCents: subtotal }),
      });
      const data = await res.json();
      if (!res.ok) {
        setCouponError(data.error || "Invalid privilege code.");
        setDiscountCents(0);
        setCouponCode(null);
      } else {
        setDiscountCents(data.discountCents);
        setCouponCode(data.code);
        setCouponMessage(`${data.code} applied: ${data.description}`);
      }
    } catch {
      setCouponError("Unable to validate code right now.");
    }
  };

  return (
    <div className="bg-[#FAF8F5] pt-28 sm:pt-32 pb-24 min-h-screen">
      <div className="border-b border-[#E5DFD5] bg-white py-12">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <p className="eyebrow text-[#B69A60]">R &amp; K ATELIER</p>
          <h1 className="heading-editorial mt-2 text-[#191511]">Shopping Bag</h1>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12 pt-12">
        {cart.length === 0 ? (
          <div className="border border-[#E5DFD5] bg-white p-16 text-center">
            <ShoppingBag className="h-10 w-10 text-[#A79B8B] mx-auto stroke-[1.2]" />
            <h2 className="font-display text-2xl mt-4">Your shopping bag is empty</h2>
            <p className="mt-2 text-sm text-[#5C534A]">
              Discover handcrafted leather goods, outerwear, footwear, and textiles.
            </p>
            <Link
              href="/shop"
              className="mt-6 inline-flex items-center gap-2 bg-[#0B0B0B] px-7 py-3.5 text-xs uppercase tracking-[0.22em] text-[#FAF8F5] hover:bg-[#302018]"
            >
              Continue Shopping <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Cart Items */}
            <div className="lg:col-span-8 bg-white border border-[#E5DFD5] divide-y divide-[#E5DFD5]">
              {cart.map((item) => (
                <div key={item.variantId} className="p-6 flex flex-col sm:flex-row gap-6">
                  <Link
                    href={`/product/${item.slug}`}
                    className="relative h-36 w-28 shrink-0 bg-[#F3F0E9] overflow-hidden"
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="120px"
                      className="object-cover"
                    />
                  </Link>

                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <Link
                          href={`/product/${item.slug}`}
                          className="font-display text-2xl text-[#191511] hover:text-[#B69A60]"
                        >
                          {item.name}
                        </Link>
                        <p className="text-xs text-[#5C534A] mt-1">
                          Colour: {item.colorName} &middot; Size: {item.size}
                        </p>
                      </div>
                      <p className="text-base font-medium">
                        <PriceDisplay cents={item.priceCents * item.quantity} />
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <div className="inline-flex items-center border border-[#E5DFD5]">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="px-3 py-2 text-[#5C534A] hover:text-[#191511]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-10 text-center text-xs font-medium">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="px-3 py-2 text-[#5C534A] hover:text-[#191511]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.variantId)}
                        className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#5C534A] hover:text-[#191511]"
                      >
                        <Trash2 className="h-3.5 w-3.5" /> Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <aside className="lg:col-span-4 bg-white border border-[#E5DFD5] p-7 space-y-6">
              <h2 className="font-display text-2xl">Order Summary</h2>

              {/* Coupon Form */}
              <form onSubmit={applyCoupon} className="space-y-2">
                <label className="block text-[11px] uppercase tracking-[0.2em] text-[#5C534A]">
                  Privilege / Coupon Code
                </label>
                <div className="flex gap-2">
                  <input
                    value={codeInput}
                    onChange={(e) => setCodeInput(e.target.value)}
                    placeholder="e.g. ATELIER10"
                    className="flex-1 border border-[#E5DFD5] px-3.5 py-2.5 text-xs uppercase tracking-wider focus:border-[#B69A60] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="border border-[#191511] px-4 py-2.5 text-[11px] uppercase tracking-[0.18em] hover:bg-[#0B0B0B] hover:text-[#FAF8F5] transition-colors"
                  >
                    Apply
                  </button>
                </div>
                {couponMessage && (
                  <p className="text-xs text-[#50382B] flex items-center gap-1.5">
                    <Tag className="h-3.5 w-3.5 text-[#B69A60]" /> {couponMessage}
                  </p>
                )}
                {couponError && <p className="text-xs text-red-700">{couponError}</p>}
              </form>

              <div className="space-y-3 border-y border-[#E5DFD5] py-5 text-sm">
                <div className="flex justify-between text-[#5C534A]">
                  <span>Subtotal</span>
                  <span><PriceDisplay cents={subtotal} /></span>
                </div>
                {discountCents > 0 && (
                  <div className="flex justify-between text-[#50382B]">
                    <span>Privilege Discount ({couponCode})</span>
                    <span>−<PriceDisplay cents={discountCents} /></span>
                  </div>
                )}
                <div className="flex justify-between text-[#5C534A]">
                  <span>Estimated Shipping</span>
                  <span>
                    {estimatedShipping === 0 ? "Complimentary" : <PriceDisplay cents={estimatedShipping} />}
                  </span>
                </div>
              </div>

              <div className="flex items-baseline justify-between">
                <span className="text-xs uppercase tracking-[0.2em] font-medium">
                  Estimated Total
                </span>
                <span className="font-display text-2xl"><PriceDisplay cents={total} /></span>
              </div>

              <Link
                href="/checkout"
                className="flex w-full items-center justify-center gap-2 bg-[#0B0B0B] py-4 text-xs uppercase tracking-[0.24em] text-[#FAF8F5] hover:bg-[#302018] transition-colors"
              >
                Proceed to Checkout <ArrowRight className="h-4 w-4" />
              </Link>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
