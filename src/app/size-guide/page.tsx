import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Size Guide",
  description: "Sizing guidance for R & K ATELIER Clothing, Footwear, and Leather Belts.",
};

export default function SizeGuidePage() {
  return (
    <div className="bg-[#FAF8F5] pt-28 sm:pt-32 pb-24 min-h-screen">
      <div className="border-b border-[#E5DFD5] bg-white py-12">
        <div className="mx-auto max-w-4xl px-6">
          <p className="eyebrow text-[#B69A60]">Fit &amp; Proportion</p>
          <h1 className="heading-editorial mt-2">Size Guide</h1>
          <p className="mt-2 text-sm text-[#5C534A]">
            General reference measurements. Individual garment measurements should be
            confirmed per final production pattern.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-6 pt-12 space-y-10">
        <section className="bg-white border border-[#E5DFD5] p-8 overflow-x-auto">
          <h2 className="font-display text-2xl mb-4">Apparel (Ready-to-Wear)</h2>
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="border-b border-[#E5DFD5] text-[11px] uppercase tracking-[0.18em] text-[#B69A60]">
                <th className="py-3">Size</th>
                <th className="py-3">Chest / Bust (cm)</th>
                <th className="py-3">Waist (cm)</th>
                <th className="py-3">Hips (cm)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5DFD5] text-[#5C534A]">
              <tr><td className="py-3 font-medium text-[#191511]">XS</td><td>82–86</td><td>64–68</td><td>88–92</td></tr>
              <tr><td className="py-3 font-medium text-[#191511]">S</td><td>87–91</td><td>69–73</td><td>93–97</td></tr>
              <tr><td className="py-3 font-medium text-[#191511]">M</td><td>92–97</td><td>74–79</td><td>98–103</td></tr>
              <tr><td className="py-3 font-medium text-[#191511]">L</td><td>98–104</td><td>80–86</td><td>104–110</td></tr>
              <tr><td className="py-3 font-medium text-[#191511]">XL</td><td>105–112</td><td>87–94</td><td>111–118</td></tr>
            </tbody>
          </table>
        </section>

        <section className="bg-white border border-[#E5DFD5] p-8 overflow-x-auto">
          <h2 className="font-display text-2xl mb-4">Footwear (EU / US / UK)</h2>
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="border-b border-[#E5DFD5] text-[11px] uppercase tracking-[0.18em] text-[#B69A60]">
                <th className="py-3">EU</th>
                <th className="py-3">US Women</th>
                <th className="py-3">US Men</th>
                <th className="py-3">UK</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5DFD5] text-[#5C534A]">
              <tr><td className="py-3 font-medium text-[#191511]">37</td><td>7</td><td>—</td><td>4</td></tr>
              <tr><td className="py-3 font-medium text-[#191511]">38</td><td>8</td><td>—</td><td>5</td></tr>
              <tr><td className="py-3 font-medium text-[#191511]">39</td><td>9</td><td>6</td><td>6</td></tr>
              <tr><td className="py-3 font-medium text-[#191511]">40</td><td>10</td><td>7</td><td>6.5</td></tr>
              <tr><td className="py-3 font-medium text-[#191511]">41</td><td>—</td><td>8</td><td>7</td></tr>
              <tr><td className="py-3 font-medium text-[#191511]">42</td><td>—</td><td>9</td><td>8</td></tr>
              <tr><td className="py-3 font-medium text-[#191511]">43</td><td>—</td><td>10</td><td>9</td></tr>
              <tr><td className="py-3 font-medium text-[#191511]">44</td><td>—</td><td>11</td><td>10</td></tr>
            </tbody>
          </table>
        </section>
      </div>
    </div>
  );
}
