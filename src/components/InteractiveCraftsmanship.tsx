"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Layers,
  Sparkles,
  Scissors,
} from "lucide-react";
import { CircularCTA, MaskHeading } from "./MotionPrimitives";

const CHAPTERS = [
  {
    num: "01",
    label: "Saddle-Stitched Leatherwork",
    headline: "An Expression of",
    italic: "Timeless Craft.",
    body: "Where heritage craftsmanship meets contemporary sophistication. Every full-grain hide is hand-evaluated, cut to architectural proportion, and stitched with waxed thread to endure decades of wear.",
    mainImage: "/images/craftsmanship-main.jpg",
    mainAlt: "Artisan hand-stitching rich espresso-brown full-grain leather",
    insetImage: "/images/leather-texture.jpg",
    insetAlt: "Espresso full-grain leather macro texture",
  },
  {
    num: "02",
    label: "Sculpted Tailoring & Drape",
    headline: "Architectural Form,",
    italic: "Fluid Movement.",
    body: "From double-faced wool overcoats to bias-cut silk satin, our garment silhouettes balance crisp shoulder structure with weightless movement — refined enough for evening, effortless by day.",
    mainImage: "/images/cat-clothing.jpg",
    mainAlt: "Sculpted obsidian black tailored wool overcoat",
    insetImage: "/images/cat-textiles.jpg",
    insetAlt: "Draped champagne-taupe silk cashmere textile",
  },
  {
    num: "03",
    label: "Brushed Champagne Hardware",
    headline: "Quiet Detail,",
    italic: "Lasting Distinction.",
    body: "Every clasp, buckle, and sculptural hoop is finished in restrained antique champagne gold — designed to catch warm directional light without ever competing with the silhouette.",
    mainImage: "/images/cat-accessories.jpg",
    mainAlt: "Sculptural brushed champagne-gold hoop earrings on travertine",
    insetImage: "/images/prod-belt.jpg",
    insetAlt: "Espresso leather belt with antique champagne-gold buckle",
  },
];

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function InteractiveCraftsmanship() {
  const [idx, setIdx] = useState(0);
  const current = CHAPTERS[idx];

  const prev = () => setIdx((i) => (i - 1 + CHAPTERS.length) % CHAPTERS.length);
  const next = () => setIdx((i) => (i + 1) % CHAPTERS.length);

  return (
    <section
      id="craftsmanship"
      className="relative overflow-hidden bg-[#141210] text-[#FAF8F5] pt-24 sm:pt-32 pb-16"
    >
      {/* Subtle warm radial atelier glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-[520px] w-[520px] rounded-full bg-[#B69A60]/8 blur-[120px]"
      />

      <div className="relative mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center pb-20">
          {/* Left Layered Editorial Photography */}
          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[16/11] w-full overflow-hidden border border-[#D4BE8C]/25 bg-[#0B0B0B]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.num}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.72, ease: LUXURY_EASE }}
                  className="absolute inset-0"
                >
                  <Image
                    src={current.mainImage}
                    alt={current.mainAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Floating Inset Macro Detail Thumbnail (Reference #2 inspired) */}
            <div className="hidden sm:block absolute -bottom-8 -right-6 w-36 md:w-44 bg-[#0B0B0B] p-2 border border-[#D4BE8C]/35 shadow-2xl">
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`inset-${current.num}`}
                    initial={{ opacity: 0, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.65, ease: LUXURY_EASE }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={current.insetImage}
                      alt={current.insetAlt}
                      fill
                      sizes="180px"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="mt-2 flex items-center justify-between px-1 text-[10px] font-mono text-[#D4BE8C]">
                <span>{current.num} / 03</span>
                <span className="h-px w-8 bg-[#D4BE8C]/40" />
              </div>
            </div>
          </div>

          {/* Right Editorial Narrative + Chapter Controls */}
          <div className="lg:col-span-6 lg:pl-10 space-y-6">
            <p className="eyebrow text-[#D4BE8C]">
              The Atelier &middot; {current.label}
            </p>

            <AnimatePresence mode="wait">
              <motion.div
                key={`copy-${current.num}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.55, ease: LUXURY_EASE }}
                className="space-y-5"
              >
                <MaskHeading>
                  <h2 className="heading-editorial text-[#FAF8F5]">
                    {current.headline}{" "}
                    <span className="italic font-light text-[#D4BE8C] block sm:inline">
                      {current.italic}
                    </span>
                  </h2>
                </MaskHeading>

                <p className="text-sm sm:text-base leading-relaxed text-[#FAF8F5]/75 max-w-xl">
                  {current.body}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Chapter Stepper + Progress Bar */}
            <div className="pt-2 flex items-center gap-5">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous craftsmanship chapter"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4BE8C]/40 text-[#D4BE8C] hover:bg-[#D4BE8C] hover:text-[#0B0B0B] transition-colors"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next craftsmanship chapter"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4BE8C]/40 text-[#D4BE8C] hover:bg-[#D4BE8C] hover:text-[#0B0B0B] transition-colors"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 max-w-[180px] h-px bg-[#FAF8F5]/15 relative overflow-hidden">
                <motion.div
                  animate={{ width: `${((idx + 1) / CHAPTERS.length) * 100}%` }}
                  transition={{ duration: 0.45, ease: LUXURY_EASE }}
                  className="absolute inset-y-0 left-0 bg-[#D4BE8C]"
                />
              </div>

              <span className="font-mono text-xs text-[#D4BE8C]">
                {current.num} / 0{CHAPTERS.length}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-8 pt-4">
              <CircularCTA href="/craftsmanship" label="Our Craftsmanship" variant="light" />
              <div className="flex items-center gap-6 text-xs uppercase tracking-[0.2em] text-[#D4BE8C]">
                <Link href="/about" className="nav-link-underline hover:text-[#FAF8F5] transition-colors">
                  Our Story
                </Link>
                <span className="text-[#FAF8F5]/20">|</span>
                <Link href="/materials" className="nav-link-underline hover:text-[#FAF8F5] transition-colors">
                  Materials
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Craft Pillars Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 border-t border-[#FAF8F5]/10 pt-12">
          {[
            {
              icon: ShieldCheck,
              title: "Heritage Craftsmanship",
              desc: "Meticulous attention to proportion and detail.",
            },
            {
              icon: Layers,
              title: "Exceptional Materials",
              desc: "Full-grain leathers, fine silks & tactile textiles.",
            },
            {
              icon: Sparkles,
              title: "Lasting Design",
              desc: "Restrained silhouettes created beyond the season.",
            },
            {
              icon: Scissors,
              title: "Thoughtful Creation",
              desc: "Precision tailoring and hand-finished hardware.",
            },
          ].map((pillar) => (
            <div
              key={pillar.title}
              className="group flex items-start gap-4 border border-transparent p-4 transition-colors duration-300 hover:border-[#D4BE8C]/25 hover:bg-[#FAF8F5]/[0.02]"
            >
              <pillar.icon className="h-5 w-5 text-[#D4BE8C] shrink-0 mt-0.5 stroke-[1.4] transition-transform duration-300 group-hover:scale-110" />
              <div>
                <h3 className="text-sm font-medium text-[#FAF8F5] tracking-wide">
                  {pillar.title}
                </h3>
                <p className="text-xs text-[#A79B8B] mt-1 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
