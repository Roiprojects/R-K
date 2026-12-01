"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, ArrowDown } from "lucide-react";

const HERO_SLIDES = [
  {
    id: "01",
    eyebrow: "R & K ATELIER",
    headlineLine1: "CRAFTED FOR",
    headlineLine2: "THE DISCERNING",
    subtitle: "Luxury leather goods, apparel & accessories — made with care.",
    image: "/images/hero-1.jpg",
    imageAlt: "Model in obsidian black tailored leather trench coat amid architectural columns",
    primaryCta: { label: "SHOP NOW", href: "/shop" },
    secondaryCta: { label: "Explore the Collection", href: "/collections/after-midnight" },
  },
  {
    id: "02",
    eyebrow: "THE LEATHER ATELIER",
    headlineLine1: "TIMELESS FORM,",
    headlineLine2: "ENDURING CRAFT",
    subtitle: "Structured full-grain leather carryalls and brushed champagne-gold hardware.",
    image: "/images/hero-2.jpg",
    imageAlt: "Structured espresso-brown calfskin handbag on honed travertine stone",
    primaryCta: { label: "SHOP LEATHER GOODS", href: "/category/leather-goods" },
    secondaryCta: { label: "Discover Our Story", href: "/craftsmanship" },
  },
];

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function CinematicHero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  const current = HERO_SLIDES[index];

  const prevSlide = () =>
    setIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextSlide = () => setIndex((prev) => (prev + 1) % HERO_SLIDES.length);

  return (
    <section
      aria-label="Featured Campaign"
      className="relative flex min-h-[92vh] sm:min-h-screen w-full items-center overflow-hidden bg-[#0B0B0B] text-[#FAF8F5] pt-24"
    >
      {/* Background Cinematic Image Reveal */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0.25, scale: 1.07 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0.25 }}
          transition={{ duration: 1.15, ease: LUXURY_EASE }}
          className="absolute inset-0"
        >
          <Image
            src={current.image}
            alt={current.imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0B]/88 via-[#0B0B0B]/50 to-[#0B0B0B]/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/70 via-transparent to-[#0B0B0B]/35" />
        </motion.div>
      </AnimatePresence>

      {/* Left Vertical Slide Counter (Desktop) */}
      <div className="hidden lg:flex flex-col items-center gap-4 absolute left-8 top-1/2 -translate-y-1/2 z-20">
        {HERO_SLIDES.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setIndex(idx)}
            aria-label={`View hero slide ${s.id}`}
            className="group flex flex-col items-center gap-2"
          >
            <span
              className={`text-[11px] tracking-[0.22em] transition-colors ${
                idx === index ? "text-[#D4BE8C] font-medium" : "text-[#FAF8F5]/45 hover:text-[#FAF8F5]"
              }`}
            >
              {s.id}
            </span>
            {idx === index && (
              <motion.span
                layoutId="hero-slide-indicator"
                className="h-8 w-px bg-[#D4BE8C]"
              />
            )}
          </button>
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-24 py-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.72, ease: LUXURY_EASE }}
            className="max-w-2xl"
          >
            <p className="eyebrow text-[#D4BE8C] mb-5">{current.eyebrow}</p>
            <h1 className="heading-hero text-[#FAF8F5]">
              {current.headlineLine1}
              <br />
              <span className="italic font-light text-[#D4BE8C]">
                {current.headlineLine2}
              </span>
            </h1>
            <p className="mt-6 max-w-lg text-sm sm:text-base leading-relaxed text-[#FAF8F5]/80">
              {current.subtitle}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4 sm:gap-5">
              <Link
                href={current.primaryCta.href}
                className="group inline-flex items-center gap-3 bg-[#D4BE8C] px-8 py-4 text-[11px] uppercase tracking-[0.24em] font-semibold text-[#0B0B0B] hover:bg-[#FAF8F5] transition-colors duration-300"
              >
                {current.primaryCta.label}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <Link
                href={current.secondaryCta.href}
                className="group inline-flex items-center gap-3 border border-[#D4BE8C]/60 bg-[#0B0B0B]/35 backdrop-blur-xs px-7 py-4 text-[11px] uppercase tracking-[0.22em] text-[#FAF8F5] hover:border-[#D4BE8C] hover:bg-[#D4BE8C]/15 transition-all duration-300"
              >
                {current.secondaryCta.label}
                <ArrowRight className="h-3.5 w-3.5 text-[#D4BE8C] transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Right Circular Prev / Next Controls */}
      <div className="hidden sm:flex flex-col gap-3 absolute right-8 top-1/2 -translate-y-1/2 z-20">
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next hero slide"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#FAF8F5]/30 text-[#FAF8F5] hover:border-[#D4BE8C] hover:text-[#D4BE8C] transition-colors"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous hero slide"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#FAF8F5]/30 text-[#FAF8F5] hover:border-[#D4BE8C] hover:text-[#D4BE8C] transition-colors"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
      </div>

      {/* Bottom Scroll & Slide Readout */}
      <div className="absolute bottom-7 left-6 right-6 sm:left-10 sm:right-10 lg:left-24 lg:right-24 z-20 flex items-center justify-between text-[11px] uppercase tracking-[0.24em] text-[#FAF8F5]/70">
        <a
          href="#categories"
          className="inline-flex items-center gap-2 hover:text-[#D4BE8C] transition-colors"
        >
          <ArrowDown className="h-3.5 w-3.5 text-[#D4BE8C]" /> Scroll to Explore
        </a>
        <span className="font-mono text-[#D4BE8C]">
          {current.id} / 0{HERO_SLIDES.length}
        </span>
      </div>
    </section>
  );
}
