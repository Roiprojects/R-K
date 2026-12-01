import React from "react";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Materials",
  description: "Explore the leathers, silks, linens, and precious finishes of R & K ATELIER.",
};

export default function MaterialsPage() {
  const materials = [
    {
      title: "Full-Grain Leathers",
      image: "/images/leather-texture.jpg",
      desc: "Selected for natural grain depth, structural poise, and supple touch across handbags, outerwear, footwear, and small leather goods.",
    },
    {
      title: "Fine Silks & Textiles",
      image: "/images/cat-textiles.jpg",
      desc: "Fluid silk satin, crisp cotton, breathable linen, and cashmere blends loomed for both apparel and serene interior textiles.",
    },
    {
      title: "Brushed Champagne Hardware",
      image: "/images/cat-accessories.jpg",
      desc: "Restrained antique and champagne-gold finishes designed to complement obsidian black and espresso leather without glare.",
    },
  ];

  return (
    <div className="bg-[#FAF8F5] pt-28 sm:pt-32 pb-24 min-h-screen">
      <div className="border-b border-[#E5DFD5] bg-white py-12">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-8">
          <p className="eyebrow text-[#B69A60]">Material Library</p>
          <h1 className="heading-editorial mt-2 text-[#191511]">Exceptional Materials</h1>
          <p className="mt-3 max-w-2xl text-sm text-[#5C534A]">
            Tactile foundations chosen for quiet lustre and longevity. Final supplier and
            origin details are subject to confirmation by R &amp; K ATELIER.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-[1280px] px-6 sm:px-8 pt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
        {materials.map((m) => (
          <div key={m.title} className="bg-white border border-[#E5DFD5] overflow-hidden">
            <div className="relative aspect-[4/3]">
              <Image src={m.image} alt={m.title} fill sizes="420px" className="object-cover" />
            </div>
            <div className="p-7 space-y-2.5">
              <h2 className="font-display text-2xl">{m.title}</h2>
              <p className="text-sm text-[#5C534A] leading-relaxed">{m.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
