"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Lock, AlertCircle, RotateCcw, ArrowRight } from "lucide-react";
import { useShopStore } from "@/store/useShopStore";
import { PriceDisplay } from "./PriceDisplay";

interface ShippingMethodOption {
  id: string;
  name: string;
  description: string;
  rateCents: number;
  freeOverCents: number | null;
  estimatedDays: string;
}

interface SavedAddress {
  id: string;
  label: string;
  fullName: string;
  line1: string;
  line2: string | null;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone: string;
}

export function CheckoutClient({
  shippingMethods,
  user,
  savedAddresses,
}: {
  shippingMethods: ShippingMethodOption[];
  user: { id: string; email: string; name: string; phone: string | null } | null;
  savedAddresses: SavedAddress[];
}) {
  const router = useRouter();
  const { cart, couponCode, clearCart } = useShopStore();

  const defaultAddr = savedAddresses[0];
  const [email, setEmail] = useState(user?.email || "");
  const [shippingName, setShippingName] = useState(defaultAddr?.fullName || user?.name || "");
  const [shippingPhone, setShippingPhone] = useState(defaultAddr?.phone || user?.phone || "");
  const [shippingLine1, setShippingLine1] = useState(defaultAddr?.line1 || "");
  const [shippingLine2, setShippingLine2] = useState(defaultAddr?.line2 || "");
  const [shippingCity, setShippingCity] = useState(defaultAddr?.city || "");
  const [shippingState, setShippingState] = useState(defaultAddr?.state || "");
  const [shippingPostal, setShippingPostal] = useState(defaultAddr?.postalCode || "");
  const [shippingCountry, setShippingCountry] = useState(
    defaultAddr?.country || "United States"
  );
  const [shippingMethodId, setShippingMethodId] = useState(shippingMethods[0]?.id || "");
  const [sandboxOutcome, setSandboxOutcome] = useState<"SUCCEEDED" | "FAILED" | "CANCELLED">(
    "SUCCEEDED"
  );

  const [submitting, setSubmitting] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);

  const subtotal = cart.reduce((sum, item) => sum + item.priceCents * item.quantity, 0);
  const activeMethod = shippingMethods.find((m) => m.id === shippingMethodId);
  const shippingCents = activeMethod
    ? activeMethod.freeOverCents !== null && subtotal >= activeMethod.freeOverCents
      ? 0
      : activeMethod.rateCents
    : 0;
  const estimatedTotal = subtotal + shippingCents;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    setSubmitting(true);
    setPaymentError(null);

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          shippingName,
          shippingPhone,
          shippingLine1,
          shippingLine2,
          shippingCity,
          shippingState,
          shippingPostal,
          shippingCountry,
          shippingMethodId,
          couponCode,
          sandboxOutcome,
          items: cart.map((item) => ({
            variantId: item.variantId,
            quantity: item.quantity,
          })),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setPaymentError(data.error || "Payment could not be authorised.");
        setSubmitting(false);
        return;
      }

      clearCart();
      router.push(`/order-confirmation/${data.orderId}`);
    } catch {
      setPaymentError("Network error while contacting payment gateway.");
      setSubmitting(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="bg-[#FAF8F5] pt-36 pb-24 min-h-screen px-6 text-center">
        <h1 className="heading-editorial">Your shopping bag is empty</h1>
        <p className="mt-3 text-sm text-[#5C534A]">
          Select pieces from our catalogue before proceeding to checkout.
        </p>
        <Link
          href="/shop"
          className="mt-6 inline-flex items-center gap-2 bg-[#0B0B0B] px-7 py-3.5 text-xs uppercase tracking-[0.22em] text-[#FAF8F5]"
        >
          Return to Shop <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF8F5] pt-28 sm:pt-32 pb-24 min-h-screen">
      <div className="border-b border-[#E5DFD5] bg-white py-10">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="eyebrow text-[#B69A60]">Secure Atelier Checkout</p>
            <h1 className="heading-section mt-1 text-[#191511]">Complete Your Order</h1>
          </div>
          {!user && (
            <p className="text-xs text-[#5C534A]">
              Checking out as guest.{" "}
              <Link href="/login" className="text-[#B69A60] underline underline-offset-4">
                Sign in
              </Link>{" "}
              for saved addresses.
            </p>
          )}
        </div>
      </div>

      <div className="mx-auto max-w-[1280px] px-6 sm:px-8 pt-10">
        {paymentError && (
          <div className="mb-8 border border-red-300 bg-red-50 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-red-700 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-red-900">Payment Not Completed</p>
                <p className="text-xs text-red-800 mt-1">{paymentError}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setSandboxOutcome("SUCCEEDED");
                  setPaymentError(null);
                }}
                className="inline-flex items-center gap-1.5 border border-[#0B0B0B] bg-white px-4 py-2 text-xs uppercase tracking-[0.16em]"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Retry Payment
              </button>
              <Link
                href="/cart"
                className="text-xs uppercase tracking-[0.16em] text-[#5C534A] underline underline-offset-4"
              >
                Return to Bag
              </Link>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Form Columns */}
          <div className="lg:col-span-7 space-y-8">
            {/* Contact */}
            <section className="bg-white border border-[#E5DFD5] p-6 sm:p-8 space-y-5">
              <h2 className="font-display text-2xl">1. Contact Details</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5C534A] mb-1.5">
                    Email Address *
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full border border-[#E5DFD5] px-3.5 py-2.5 text-sm focus:border-[#B69A60] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5C534A] mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    required
                    value={shippingPhone}
                    onChange={(e) => setShippingPhone(e.target.value)}
                    className="w-full border border-[#E5DFD5] px-3.5 py-2.5 text-sm focus:border-[#B69A60] focus:outline-none"
                  />
                </div>
              </div>
            </section>

            {/* Shipping Address */}
            <section className="bg-white border border-[#E5DFD5] p-6 sm:p-8 space-y-5">
              <h2 className="font-display text-2xl">2. Shipping Address</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5C534A] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    required
                    value={shippingName}
                    onChange={(e) => setShippingName(e.target.value)}
                    className="w-full border border-[#E5DFD5] px-3.5 py-2.5 text-sm focus:border-[#B69A60] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5C534A] mb-1.5">
                    Address Line 1 *
                  </label>
                  <input
                    required
                    value={shippingLine1}
                    onChange={(e) => setShippingLine1(e.target.value)}
                    className="w-full border border-[#E5DFD5] px-3.5 py-2.5 text-sm focus:border-[#B69A60] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5C534A] mb-1.5">
                    Apartment, Suite, etc. (Optional)
                  </label>
                  <input
                    value={shippingLine2}
                    onChange={(e) => setShippingLine2(e.target.value)}
                    className="w-full border border-[#E5DFD5] px-3.5 py-2.5 text-sm focus:border-[#B69A60] focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5C534A] mb-1.5">
                      City *
                    </label>
                    <input
                      required
                      value={shippingCity}
                      onChange={(e) => setShippingCity(e.target.value)}
                      className="w-full border border-[#E5DFD5] px-3.5 py-2.5 text-sm focus:border-[#B69A60] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5C534A] mb-1.5">
                      State / Region *
                    </label>
                    <input
                      required
                      value={shippingState}
                      onChange={(e) => setShippingState(e.target.value)}
                      className="w-full border border-[#E5DFD5] px-3.5 py-2.5 text-sm focus:border-[#B69A60] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5C534A] mb-1.5">
                      Postal Code *
                    </label>
                    <input
                      required
                      value={shippingPostal}
                      onChange={(e) => setShippingPostal(e.target.value)}
                      className="w-full border border-[#E5DFD5] px-3.5 py-2.5 text-sm focus:border-[#B69A60] focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5C534A] mb-1.5">
                    Country *
                  </label>
                  <input
                    required
                    value={shippingCountry}
                    onChange={(e) => setShippingCountry(e.target.value)}
                    className="w-full border border-[#E5DFD5] px-3.5 py-2.5 text-sm focus:border-[#B69A60] focus:outline-none"
                  />
                </div>
              </div>
            </section>

            {/* Delivery Method */}
            <section className="bg-white border border-[#E5DFD5] p-6 sm:p-8 space-y-4">
              <h2 className="font-display text-2xl">3. Delivery Method</h2>
              <div className="space-y-3">
                {shippingMethods.map((method) => {
                  const isFree =
                    method.freeOverCents !== null && subtotal >= method.freeOverCents;
                  return (
                    <label
                      key={method.id}
                      className={`flex items-start justify-between gap-4 border p-4 cursor-pointer transition-colors ${
                        shippingMethodId === method.id
                          ? "border-[#0B0B0B] bg-[#FAF8F5]"
                          : "border-[#E5DFD5] hover:border-[#B69A60]"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="radio"
                          name="shippingMethod"
                          checked={shippingMethodId === method.id}
                          onChange={() => setShippingMethodId(method.id)}
                          className="mt-1 accent-[#0B0B0B]"
                        />
                        <div>
                          <p className="text-sm font-medium text-[#191511]">{method.name}</p>
                          <p className="text-xs text-[#5C534A] mt-0.5">{method.description}</p>
                          <p className="text-[11px] uppercase tracking-[0.15em] text-[#B69A60] mt-1">
                            Estimated: {method.estimatedDays}
                          </p>
                        </div>
                      </div>
                      <span className="text-sm font-medium shrink-0">
                        {isFree ? "Complimentary" : <PriceDisplay cents={method.rateCents} />}
                      </span>
                    </label>
                  );
                })}
              </div>
            </section>

            {/* Payment Gateway (Sandbox Mode) */}
            <section className="bg-white border border-[#E5DFD5] p-6 sm:p-8 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-2xl">4. Payment Gateway</h2>
                <span className="inline-flex items-center gap-1.5 bg-[#F3F0E9] px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#50382B]">
                  <Lock className="h-3 w-3 text-[#B69A60]" /> Sandbox Mode
                </span>
              </div>
              <p className="text-xs leading-relaxed text-[#5C534A]">
                Hosted payment adapter is configured for Stripe or Razorpay. Until production
                credentials are provided in <code>.env</code>, checkout runs in explicit{" "}
                <strong>Sandbox Test Mode</strong> — no real card is charged and no raw card
                numbers are stored.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                {[
                  { val: "SUCCEEDED", label: "Simulate Approved" },
                  { val: "FAILED", label: "Simulate Declined" },
                  { val: "CANCELLED", label: "Simulate Cancelled" },
                ].map((opt) => (
                  <button
                    key={opt.val}
                    type="button"
                    onClick={() =>
                      setSandboxOutcome(opt.val as "SUCCEEDED" | "FAILED" | "CANCELLED")
                    }
                    className={`border py-2.5 text-xs tracking-wide transition-colors ${
                      sandboxOutcome === opt.val
                        ? "border-[#0B0B0B] bg-[#0B0B0B] text-[#FAF8F5]"
                        : "border-[#E5DFD5] text-[#5C534A] hover:border-[#B69A60]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </section>
          </div>

          {/* Right Order Summary */}
          <aside className="lg:col-span-5 lg:sticky lg:top-28 bg-white border border-[#E5DFD5] p-6 sm:p-8 space-y-6">
            <h2 className="font-display text-2xl">Order Summary</h2>

            <ul className="divide-y divide-[#E5DFD5]">
              {cart.map((item) => (
                <li key={item.variantId} className="py-4 flex gap-4">
                  <div className="relative h-20 w-16 shrink-0 bg-[#F3F0E9] overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <p className="font-display text-base">{item.name}</p>
                    <p className="text-xs text-[#5C534A]">
                      {item.colorName} &middot; {item.size} &middot; Qty {item.quantity}
                    </p>
                  </div>
                  <span className="text-sm font-medium">
                    <PriceDisplay cents={item.priceCents * item.quantity} />
                  </span>
                </li>
              ))}
            </ul>

            <div className="space-y-2.5 border-y border-[#E5DFD5] py-4 text-sm">
              <div className="flex justify-between text-[#5C534A]">
                <span>Subtotal</span>
                <span><PriceDisplay cents={subtotal} /></span>
              </div>
              {couponCode && (
                <div className="flex justify-between text-[#50382B]">
                  <span>Applied Privilege Code</span>
                  <span>{couponCode} (validated on server)</span>
                </div>
              )}
              <div className="flex justify-between text-[#5C534A]">
                <span>Shipping</span>
                <span>
                  {shippingCents === 0 ? "Complimentary" : <PriceDisplay cents={shippingCents} />}
                </span>
              </div>
            </div>

            <div className="flex items-baseline justify-between">
              <span className="text-xs uppercase tracking-[0.2em] font-medium">
                Estimated Total
              </span>
              <span className="font-display text-2xl"><PriceDisplay cents={estimatedTotal} /></span>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-[#0B0B0B] py-4 text-xs uppercase tracking-[0.24em] text-[#FAF8F5] hover:bg-[#302018] transition-colors disabled:opacity-50"
            >
              {submitting ? "Authorising..." : "Complete Order (Sandbox)"}
            </button>
          </aside>
        </form>
      </div>
    </div>
  );
}
