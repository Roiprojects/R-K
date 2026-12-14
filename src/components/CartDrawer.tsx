"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useShopStore } from "@/store/useShopStore";
import { PriceDisplay } from "./PriceDisplay";

const FREE_SHIPPING_THRESHOLD = 25000;

export function CartDrawer() {
  const { isCartOpen, closeCart, cart, updateQuantity, removeFromCart } = useShopStore();

  const subtotal = cart.reduce((sum, item) => sum + item.priceCents * item.quantity, 0);
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-50 bg-[#0B0B0B]/55 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Shopping bag"
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-[#FAF8F5] text-[#191511] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#E5DFD5] px-6 py-5 bg-white">
              <div>
                <h2 className="font-display text-xl tracking-wide">Your Shopping Bag</h2>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#5C534A] mt-0.5">
                  {cart.reduce((a, b) => a + b.quantity, 0)} piece
                  {cart.reduce((a, b) => a + b.quantity, 0) === 1 ? "" : "s"} selected
                </p>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close shopping bag"
                className="p-2 text-[#5C534A] hover:text-[#191511] transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Complimentary Shipping Progress */}
            {cart.length > 0 && (
              <div className="border-b border-[#E5DFD5] bg-[#F3F0E9] px-6 py-3">
                <p className="text-[11px] tracking-[0.06em] text-[#191511]">
                  {remainingForFreeShipping === 0 ? (
                    <span className="text-[#50382B] font-medium">
                      You have unlocked Complimentary Atelier Standard Shipping.
                    </span>
                  ) : (
                    <>
                      Add{" "}
                      <span className="font-semibold">
                        <PriceDisplay cents={remainingForFreeShipping} />
                      </span>{" "}
                      more for complimentary standard shipping.
                    </>
                  )}
                </p>
                <div className="mt-2 h-1 w-full bg-[#E5DFD5] overflow-hidden">
                  <div
                    className="h-full bg-[#B69A60] transition-all duration-500"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            )}

            {/* Items */}
            <div
              data-lenis-prevent
              onWheel={(e) => e.stopPropagation()}
              className="flex-1 overflow-y-auto overscroll-contain px-6 py-6"
            >
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-12">
                  <ShoppingBag className="h-10 w-10 text-[#A79B8B] stroke-[1.2]" />
                  <p className="font-display text-2xl mt-4">Your bag is empty</p>
                  <p className="text-sm text-[#5C534A] mt-2 max-w-xs">
                    Explore our latest leather goods, tailored apparel, footwear, and fine
                    textiles.
                  </p>
                  <Link
                    href="/shop"
                    onClick={closeCart}
                    className="mt-6 inline-flex items-center gap-2 bg-[#0B0B0B] px-7 py-3.5 text-[11px] uppercase tracking-[0.22em] text-[#FAF8F5] hover:bg-[#302018] transition-colors"
                  >
                    Explore Catalogue <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ) : (
                <ul className="space-y-6">
                  {cart.map((item) => (
                    <li
                      key={item.variantId}
                      className="flex gap-4 border-b border-[#E5DFD5] pb-6 last:border-b-0"
                    >
                      <Link
                        href={`/product/${item.slug}`}
                        onClick={closeCart}
                        className="relative h-28 w-22 shrink-0 overflow-hidden bg-[#F3F0E9]"
                      >
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="96px"
                          className="object-cover"
                        />
                      </Link>
                      <div className="flex flex-1 flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              href={`/product/${item.slug}`}
                              onClick={closeCart}
                              className="font-display text-lg leading-snug hover:text-[#B69A60] transition-colors"
                            >
                              {item.name}
                            </Link>
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.variantId)}
                              aria-label={`Remove ${item.name}`}
                              className="p-1 text-[#A79B8B] hover:text-[#191511]"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                          <p className="text-xs text-[#5C534A] mt-1">
                            {item.colorName} &middot; {item.size}
                          </p>
                        </div>

                        <div className="flex items-center justify-between pt-3">
                          <div className="inline-flex items-center border border-[#E5DFD5] bg-white">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.variantId, item.quantity - 1)
                              }
                              aria-label="Decrease quantity"
                              className="px-2.5 py-1.5 text-[#5C534A] hover:text-[#191511]"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-8 text-center text-xs font-medium">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.variantId, item.quantity + 1)
                              }
                              aria-label="Increase quantity"
                              className="px-2.5 py-1.5 text-[#5C534A] hover:text-[#191511]"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <span className="text-sm font-medium">
                            <PriceDisplay cents={item.priceCents * item.quantity} />
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer Actions */}
            {cart.length > 0 && (
              <div className="border-t border-[#E5DFD5] bg-white px-6 py-5 space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="uppercase tracking-[0.18em] text-xs text-[#5C534A]">
                    Estimated Subtotal
                  </span>
                  <span className="font-display text-xl font-medium">
                    <PriceDisplay cents={subtotal} />
                  </span>
                </div>
                <p className="text-[11px] text-[#5C534A]">
                  Shipping, duties, and courtesy codes are validated at checkout.
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <Link
                    href="/cart"
                    onClick={closeCart}
                    className="flex items-center justify-center border border-[#191511] px-4 py-3.5 text-[11px] uppercase tracking-[0.2em] text-[#191511] hover:bg-[#F3F0E9] transition-colors"
                  >
                    View Bag
                  </Link>
                  <Link
                    href="/checkout"
                    onClick={closeCart}
                    className="flex items-center justify-center gap-2 bg-[#0B0B0B] px-4 py-3.5 text-[11px] uppercase tracking-[0.2em] text-[#FAF8F5] hover:bg-[#302018] transition-colors"
                  >
                    Checkout <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
