"use client";

import React, { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Package } from "lucide-react";
import { formatPrice } from "@/lib/currency";

interface TrackedOrder {
  orderNumber: string;
  status: string;
  paymentStatus: string;
  trackingNumber: string | null;
  shippingMethodName: string;
  totalCents: number;
  createdAt: string;
  shippingCity: string;
  shippingCountry: string;
  items: { id: string; productName: string; variantLabel: string; quantity: number }[];
}

function TrackOrderInner() {
  const params = useSearchParams();
  const [orderNumber, setOrderNumber] = useState(params.get("orderNumber") || "");
  const [email, setEmail] = useState("");
  const [result, setResult] = useState<TrackedOrder | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch(
        `/api/orders/track?orderNumber=${encodeURIComponent(orderNumber)}&email=${encodeURIComponent(email)}`
      );
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Order not found.");
      } else {
        setResult(data.order);
      }
    } catch {
      setError("Network error while looking up order.");
    } finally {
      setLoading(false);
    }
  };

  const steps = ["NEW", "PROCESSING", "PACKING", "SHIPPED", "DELIVERED"];
  const activeStepIdx = result ? steps.indexOf(result.status) : -1;

  return (
    <div className="mx-auto max-w-2xl px-6 pt-12 space-y-8">
      <form onSubmit={handleLookup} className="bg-white border border-[#E5DFD5] p-8 space-y-4">
        <div>
          <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5C534A] mb-1.5">
            Order Number
          </label>
          <input
            required
            placeholder="e.g. RK-2026-1001"
            value={orderNumber}
            onChange={(e) => setOrderNumber(e.target.value)}
            className="w-full border border-[#E5DFD5] px-3.5 py-3 text-sm"
          />
        </div>
        <div>
          <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5C534A] mb-1.5">
            Email Address
          </label>
          <input
            required
            type="email"
            placeholder="Email used at checkout"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-[#E5DFD5] px-3.5 py-3 text-sm"
          />
        </div>
        {error && <p className="text-xs text-red-700">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[#0B0B0B] py-3.5 text-xs uppercase tracking-[0.22em] text-[#FAF8F5] hover:bg-[#302018]"
        >
          {loading ? "Locating Order..." : "Track Order"}
        </button>
      </form>

      {result && (
        <div className="bg-white border border-[#E5DFD5] p-8 space-y-6">
          <div className="flex items-center justify-between border-b border-[#E5DFD5] pb-4">
            <div>
              <p className="eyebrow text-[#B69A60]">Order Status</p>
              <h2 className="font-display text-2xl mt-1">{result.orderNumber}</h2>
            </div>
            <Package className="h-6 w-6 text-[#B69A60]" />
          </div>

          <div className="grid grid-cols-5 gap-2 text-center text-[10px] uppercase tracking-[0.12em]">
            {steps.map((s, idx) => (
              <div
                key={s}
                className={`py-2 border ${
                  idx <= activeStepIdx
                    ? "border-[#B69A60] bg-[#0B0B0B] text-[#D4BE8C]"
                    : "border-[#E5DFD5] text-[#A79B8B]"
                }`}
              >
                {s}
              </div>
            ))}
          </div>

          <div className="text-sm text-[#5C534A] space-y-1">
            <p>
              Delivery Method: <strong className="text-[#191511]">{result.shippingMethodName}</strong>
            </p>
            {result.trackingNumber && (
              <p>
                Tracking Reference: <strong className="text-[#191511]">{result.trackingNumber}</strong>
              </p>
            )}
            <p>
              Destination: {result.shippingCity}, {result.shippingCountry}
            </p>
            <p>Total: {formatPrice(result.totalCents)}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default function TrackOrderPage() {
  return (
    <div className="bg-[#FAF8F5] pt-28 sm:pt-32 pb-24 min-h-screen">
      <div className="border-b border-[#E5DFD5] bg-white py-12">
        <div className="mx-auto max-w-2xl px-6">
          <p className="eyebrow text-[#B69A60]">Order Concierge</p>
          <h1 className="heading-editorial mt-2">Track Your Order</h1>
        </div>
      </div>
      <Suspense fallback={<div className="p-12 text-center text-sm text-[#5C534A]">Loading...</div>}>
        <TrackOrderInner />
      </Suspense>
    </div>
  );
}
