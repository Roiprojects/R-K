import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Story",
  description: "Discover the vision, mission, and heritage craftsmanship of R & K ATELIER.",
};

export default function AboutPage() {
  return (
    <div className="bg-[#FAF8F5] pt-28 sm:pt-32 pb-24">
      <section className="border-b border-[#E5DFD5] bg-white py-16">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="eyebrow text-[#B69A60]">About R &amp; K ATELIER</p>
            <h1 className="heading-editorial text-[#191511]">
              Understated Luxury, Shaped to Endure.
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-[#5C534A]">
              R &amp; K ATELIER was conceived around a singular conviction: true luxury is
              quiet, tactile, and enduring. Across clothing, footwear, leather goods, fine
              textiles, and fashion accessories, each creation honours balanced proportion,
              restrained champagne-gold detail, and materials chosen to age with grace.
            </p>
          </div>
          <div className="lg:col-span-6 relative aspect-[16/11] overflow-hidden bg-[#191919]">
            <Image
              src="/images/hero-2.jpg"
              alt="R & K ATELIER structured leather handbag"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-6 sm:px-8 py-20 grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          {
            eyebrow: "Vision",
            title: "Timeless Permanence",
            body: "To build a luxury house defined not by fleeting seasonal noise, but by sculptural pieces treasured across decades.",
          },
          {
            eyebrow: "Mission",
            title: "Precision in Every Detail",
            body: "To unite thoughtful design, disciplined material selection, and a serene client experience across every touchpoint.",
          },
          {
            eyebrow: "Atelier Standard",
            title: "Craftsmanship First",
            body: "Every seam, clasp, and woven edge is evaluated for longevity, comfort, and quiet architectural clarity.",
          },
        ].map((item) => (
          <div key={item.title} className="bg-white border border-[#E5DFD5] p-8 space-y-3">
            <p className="eyebrow text-[#B69A60]">{item.eyebrow}</p>
            <h2 className="font-display text-2xl text-[#191511]">{item.title}</h2>
            <p className="text-sm leading-relaxed text-[#5C534A]">{item.body}</p>
          </div>
        ))}
      </section>

      <div className="mx-auto max-w-[1280px] px-6 sm:px-8 flex flex-wrap gap-4">
        <Link
          href="/craftsmanship"
          className="inline-flex items-center gap-2 bg-[#0B0B0B] px-7 py-3.5 text-xs uppercase tracking-[0.22em] text-[#FAF8F5] hover:bg-[#302018]"
        >
          Explore Craftsmanship <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href="/materials"
          className="inline-flex items-center gap-2 border border-[#191511] px-7 py-3.5 text-xs uppercase tracking-[0.22em] hover:bg-white"
        >
          Discover Materials
        </Link>
      </div>
    </div>
  );
}
