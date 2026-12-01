import React from "react";
import Link from "next/link";
import { HelpCircle, Ruler, Truck, Sparkles, Package, Mail } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Help Center",
  description: "FAQs, Size Guide, Order Tracking, Shipping Help, and Product Care for R & K ATELIER.",
};

export default function HelpCenterPage() {
  const cards = [
    { href: "/faq", icon: HelpCircle, title: "Frequently Asked Questions", desc: "Answers on ordering, sizing, payments, and atelier services." },
    { href: "/size-guide", icon: Ruler, title: "Size Guide", desc: "Detailed measurements for Clothing, Footwear, and Leather Belts." },
    { href: "/track-order", icon: Package, title: "Track Your Order", desc: "Check live dispatch status using your order number and email." },
    { href: "/shipping", icon: Truck, title: "Shipping Information", desc: "Delivery tiers, insured courier dispatch, and timelines." },
    { href: "/product-care", icon: Sparkles, title: "Product Care", desc: "Preserving full-grain leather, silk, wool, and champagne-gold finishes." },
    { href: "/contact", icon: Mail, title: "Contact Concierge", desc: "Speak directly with an R & K ATELIER advisor." },
  ];

  return (
    <div className="bg-[#FAF8F5] pt-28 sm:pt-32 pb-24 min-h-screen">
      <div className="border-b border-[#E5DFD5] bg-white py-12">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-8">
          <p className="eyebrow text-[#B69A60]">Client Support</p>
          <h1 className="heading-editorial mt-2">Help Center</h1>
        </div>
      </div>

      <div className="mx-auto max-w-[1280px] px-6 sm:px-8 pt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((c) => (
          <Link
            key={c.href}
            href={c.href}
            className="group bg-white border border-[#E5DFD5] p-8 hover:border-[#B69A60] transition-colors space-y-3"
          >
            <c.icon className="h-6 w-6 text-[#B69A60] stroke-[1.4]" />
            <h2 className="font-display text-2xl group-hover:text-[#B69A60] transition-colors">
              {c.title}
            </h2>
            <p className="text-sm text-[#5C534A] leading-relaxed">{c.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
