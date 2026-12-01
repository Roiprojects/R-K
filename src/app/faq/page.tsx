"use client";

import React, { useState } from "react";

const FAQS = [
  {
    q: "How are R & K ATELIER orders packaged and dispatched?",
    a: "Every piece is inspected and presented in signature R & K ATELIER packaging with protective dust bags for leather goods and footwear. Final dispatch lead times and carriers are configurable in the Admin Panel.",
  },
  {
    q: "Can I check out as a guest or should I create an account?",
    a: "Both guest checkout and registered client checkout are supported. Creating an account enables saved addresses, full order history, downloadable invoices, and streamlined return requests.",
  },
  {
    q: "How do I track my order?",
    a: "Visit the Track Order page and enter your Order Number (e.g. RK-2026-1001) alongside the email address used at checkout.",
  },
  {
    q: "How do returns and exchanges work?",
    a: "Signed-in clients can submit a return or cancellation request directly from My Account → My Orders. Final return windows and eligibility terms are confirmed by R & K ATELIER prior to production launch.",
  },
  {
    q: "How do I care for full-grain leather and silk pieces?",
    a: "Store leather pieces away from direct heat in their protective dust bag and condition sparingly with neutral balm. Silk and tailored wool pieces should be professionally dry cleaned.",
  },
];

export default function FaqPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="bg-[#FAF8F5] pt-28 sm:pt-32 pb-24 min-h-screen">
      <div className="border-b border-[#E5DFD5] bg-white py-12">
        <div className="mx-auto max-w-4xl px-6">
          <p className="eyebrow text-[#B69A60]">Customer Care</p>
          <h1 className="heading-editorial mt-2">Frequently Asked Questions</h1>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-6 pt-12 space-y-3">
        {FAQS.map((item, idx) => {
          const open = openIdx === idx;
          return (
            <div key={item.q} className="bg-white border border-[#E5DFD5]">
              <button
                type="button"
                onClick={() => setOpenIdx(open ? null : idx)}
                aria-expanded={open}
                className="flex w-full items-center justify-between px-6 py-5 text-left font-display text-xl text-[#191511]"
              >
                <span>{item.q}</span>
                <span className="text-[#B69A60] ml-4">{open ? "−" : "+"}</span>
              </button>
              {open && (
                <div className="px-6 pb-6 text-sm leading-relaxed text-[#5C534A] border-t border-[#E5DFD5] pt-4">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
