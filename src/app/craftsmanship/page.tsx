import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Craftsmanship",
  description: "A study in leatherwork, tailoring, and finishing at R & K ATELIER.",
};

export default function CraftsmanshipPage() {
  return (
    <div className="bg-[#FAF8F5] pt-28 sm:pt-32 pb-24">
      <section className="bg-[#0B0B0B] text-[#FAF8F5] py-20">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <p className="eyebrow text-[#D4BE8C]">The Atelier</p>
            <h1 className="heading-hero text-[#FAF8F5]">
              A Study in <span className="italic font-light text-[#D4BE8C]">Craftsmanship</span>
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-[#FAF8F5]/75">
              Every silhouette begins with tactile discipline — selecting hides for natural
              grain character, refining pattern lines for effortless drape, and finishing
              every edge by hand.
            </p>
          </div>
          <div className="lg:col-span-7 relative aspect-[16/10] overflow-hidden border border-[#D4BE8C]/20">
            <Image
              src="/images/craftsmanship-main.jpg"
              alt="Artisan hand-stitching full-grain leather"
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-6 sm:px-8 py-20 grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          {
            step: "01",
            title: "Pattern & Architecture",
            desc: "Balanced proportions developed through iterative draping and structural modelling.",
          },
          {
            step: "02",
            title: "Hand Finishing",
            desc: "Precision saddle stitching, burnished leather edges, and brushed champagne-gold hardware.",
          },
          {
            step: "03",
            title: "Inspection & Presentation",
            desc: "Each piece is inspected and presented in signature obsidian and ivory atelier packaging.",
          },
        ].map((s) => (
          <div key={s.step} className="bg-white border border-[#E5DFD5] p-8 space-y-3">
            <p className="font-mono text-xs text-[#B69A60]">{s.step}</p>
            <h2 className="font-display text-2xl">{s.title}</h2>
            <p className="text-sm text-[#5C534A] leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </section>

      <div className="mx-auto max-w-[1280px] px-6 sm:px-8 text-center">
        <p className="text-xs text-[#5C534A] mb-6">
          Note: Specific manufacturing origin and certification disclosures will be updated
          upon final confirmation from R &amp; K ATELIER.
        </p>
        <Link
          href="/shop"
          className="inline-block bg-[#0B0B0B] px-8 py-4 text-xs uppercase tracking-[0.22em] text-[#FAF8F5] hover:bg-[#302018]"
        >
          Explore the Collection
        </Link>
      </div>
    </div>
  );
}
