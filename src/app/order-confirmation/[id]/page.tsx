import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, Package, ArrowRight } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/currency";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Order Confirmation",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function OrderConfirmationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const order = await prisma.order.findUnique({
    where: { id },
    include: { items: true },
  });

  if (!order) notFound();

  return (
    <div className="bg-[#FAF8F5] pt-32 pb-24 min-h-screen">
      <div className="mx-auto max-w-3xl px-6">
        <div className="bg-white border border-[#E5DFD5] p-8 sm:p-12 space-y-8">
          <div className="text-center space-y-3 border-b border-[#E5DFD5] pb-8">
            <CheckCircle2 className="h-12 w-12 text-[#B69A60] mx-auto stroke-[1.3]" />
            <p className="eyebrow text-[#B69A60]">Order Confirmed</p>
            <h1 className="heading-section text-[#191511]">
              Thank You for Your Order
            </h1>
            <p className="text-sm text-[#5C534A]">
              Order Number:{" "}
              <strong className="text-[#191511] tracking-wider">
                {order.orderNumber}
              </strong>
            </p>
            {order.paymentProvider === "sandbox" && (
              <p className="inline-block bg-[#F3F0E9] px-4 py-1.5 text-[11px] text-[#50382B]">
                Processed in Sandbox Test Mode — no real financial charge was made.
              </p>
            )}
          </div>

          {/* Items */}
          <div>
            <h2 className="text-xs uppercase tracking-[0.22em] text-[#5C534A] mb-4">
              Pieces Reserved
            </h2>
            <ul className="divide-y divide-[#E5DFD5]">
              {order.items.map((item) => (
                <li key={item.id} className="py-3.5 flex items-center justify-between text-sm">
                  <div>
                    <p className="font-display text-lg">{item.productName}</p>
                    <p className="text-xs text-[#5C534A]">
                      {item.variantLabel} &middot; Qty {item.quantity} &middot; SKU {item.sku}
                    </p>
                  </div>
                  <span className="font-medium">
                    {formatPrice(item.unitPriceCents * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Totals */}
          <div className="border-t border-[#E5DFD5] pt-5 space-y-2 text-sm">
            <div className="flex justify-between text-[#5C534A]">
              <span>Subtotal</span>
              <span>{formatPrice(order.subtotalCents)}</span>
            </div>
            {order.discountCents > 0 && (
              <div className="flex justify-between text-[#50382B]">
                <span>Discount ({order.couponCode})</span>
                <span>−{formatPrice(order.discountCents)}</span>
              </div>
            )}
            <div className="flex justify-between text-[#5C534A]">
              <span>Shipping ({order.shippingMethodName})</span>
              <span>
                {order.shippingCents === 0 ? "Complimentary" : formatPrice(order.shippingCents)}
              </span>
            </div>
            <div className="flex justify-between pt-3 border-t border-[#E5DFD5] text-base font-medium">
              <span>Total Paid ({order.paymentStatus})</span>
              <span className="font-display text-2xl">{formatPrice(order.totalCents)}</span>
            </div>
          </div>

          {/* Delivery Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-[#FAF8F5] border border-[#E5DFD5] p-5 text-xs">
            <div>
              <p className="uppercase tracking-[0.18em] text-[#B69A60] mb-1.5">
                Shipping Destination
              </p>
              <p className="text-[#191511] font-medium">{order.shippingName}</p>
              <p className="text-[#5C534A]">{order.shippingLine1}</p>
              {order.shippingLine2 && <p className="text-[#5C534A]">{order.shippingLine2}</p>}
              <p className="text-[#5C534A]">
                {order.shippingCity}, {order.shippingState} {order.shippingPostal}
              </p>
              <p className="text-[#5C534A]">{order.shippingCountry}</p>
            </div>
            <div>
              <p className="uppercase tracking-[0.18em] text-[#B69A60] mb-1.5">
                Dispatch &amp; Tracking
              </p>
              <p className="text-[#191511] font-medium">{order.shippingMethodName}</p>
              {order.trackingNumber && (
                <p className="text-[#5C534A] mt-1">
                  Tracking Reference: <strong>{order.trackingNumber}</strong>
                </p>
              )}
              <p className="text-[#5C534A] mt-1">Status: {order.status}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href={`/track-order?orderNumber=${encodeURIComponent(order.orderNumber)}`}
              className="inline-flex items-center gap-2 border border-[#191511] px-6 py-3 text-xs uppercase tracking-[0.2em] hover:bg-[#F3F0E9]"
            >
              <Package className="h-4 w-4" /> Track Order
            </Link>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 bg-[#0B0B0B] px-6 py-3 text-xs uppercase tracking-[0.2em] text-[#FAF8F5] hover:bg-[#302018]"
            >
              Continue Shopping <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
