import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Product Care",
  description: "Preserving your R & K ATELIER leather goods, apparel, footwear, textiles, and jewellery.",
};

export default function ProductCarePage() {
  const guides = [
    {
      title: "Full-Grain Leather Goods & Jackets",
      body: "Protect leather from prolonged moisture and direct sunlight. Wipe gently with a soft, dry cotton cloth and store bags lightly stuffed with acid-free tissue inside their protective dust bag.",
    },
    {
      title: "Calfskin Footwear",
      body: "Allow footwear to rest between wears using cedar shoe trees. Brush away surface dust after each wear and nourish periodically with a neutral or colour-matched cream polish.",
    },
    {
      title: "Silks, Cashmere & Fine Textiles",
      body: "Dry clean silk and tailored wool garments professionally. Air cashmere throws flat after use and fold neatly in breathable cotton storage.",
    },
    {
      title: "Champagne-Gold Jewellery & Hardware",
      body: "Avoid direct contact with perfume, lotions, or water. Polish gently with an untreated microfibre cloth and store separately to prevent fine scratches.",
    },
  ];

  return (
    <div className="bg-[#FAF8F5] pt-28 sm:pt-32 pb-24 min-h-screen">
      <div className="border-b border-[#E5DFD5] bg-white py-12">
        <div className="mx-auto max-w-4xl px-6">
          <p className="eyebrow text-[#B69A60]">Longevity &amp; Preservation</p>
          <h1 className="heading-editorial mt-2">Product Care</h1>
        </div>
      </div>
      <div className="mx-auto max-w-4xl px-6 pt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
        {guides.map((g) => (
          <div key={g.title} className="bg-white border border-[#E5DFD5] p-8 space-y-3">
            <h2 className="font-display text-2xl">{g.title}</h2>
            <p className="text-sm text-[#5C534A] leading-relaxed">{g.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
