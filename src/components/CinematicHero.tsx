"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, ArrowDown, Play } from "lucide-react";

const HERO_SLIDES = [
  {
    id: "01",
    eyebrow: "R & K ATELIER — AUTUMN / WINTER",
    headlineLine1: "CRAFTED FOR",
    headlineLine2: "THE DISCERNING",
    subtitle:
      "Architectural leather outerwear, structured carryalls, and understated accessories — shaped with quiet discipline.",
    image: "/images/hero-1.jpg",
    imageAlt: "Model in obsidian black tailored leather trench coat amid architectural columns",
    primaryCta: { label: "SHOP NOW", href: "/shop" },
    secondaryCta: { label: "Explore After Midnight", href: "/collections/after-midnight" },
  },
  {
    id: "02",
    eyebrow: "THE LEATHER ATELIER",
    headlineLine1: "TIMELESS FORM,",
    headlineLine2: "ENDURING CRAFT",
    subtitle:
      "Full-grain espresso leather goods finished with brushed champagne-gold hardware and hand-burnished edges.",
    image: "/images/hero-2.jpg",
    imageAlt: "Structured espresso-brown calfskin handbag on honed travertine stone",
    primaryCta: { label: "SHOP LEATHER GOODS", href: "/category/leather-goods" },
    secondaryCta: { label: "Discover Our Story", href: "/craftsmanship" },
  },
  {
    id: "03",
    eyebrow: "THE ATELIER EXPERIENCE",
    headlineLine1: "AN EXPRESSION OF",
    headlineLine2: "TIMELESS CRAFT",
    subtitle:
      "Where heritage saddle-stitching meets contemporary proportion — designed to endure beyond the season.",
    image: "/images/craftsmanship-main.jpg",
    imageAlt: "Master artisan hands saddle-stitching espresso full-grain leather",
    primaryCta: { label: "EXPLORE COLLECTIONS", href: "/collections" },
    secondaryCta: { label: "View Materials", href: "/materials" },
  },
];

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const SLIDE_DURATION_MS = 7500;

export function CinematicHero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => clearInterval(timer);
  }, [index]);

  const current = HERO_SLIDES[index];

  const prevSlide = () =>
    setIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextSlide = () => setIndex((prev) => (prev + 1) % HERO_SLIDES.length);

  return (
    <section
      aria-label="Featured Campaign"
      className="relative flex min-h-[94vh] sm:min-h-screen w-full items-center overflow-hidden bg-[#0B0B0B] text-[#FAF8F5] pt-24"
    >
      {/* Background Cinematic Image Reveal with slow Ken Burns */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0.15, scale: 1.09 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0.15, scale: 1.02 }}
          transition={{ duration: 1.25, ease: LUXURY_EASE }}
          className="absolute inset-0"
        >
          <Image
            src={current.image}
            alt={current.imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center animate-ken-burns"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0B]/92 via-[#0B0B0B]/52 to-[#0B0B0B]/18" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/80 via-transparent to-[#0B0B0B]/40" />
        </motion.div>
      </AnimatePresence>

      {/* Subtle Architectural Gold Frame Hairlines (Desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute inset-y-28 left-20 right-20 border-x border-[#D4BE8C]/12 z-10"
      />

      {/* Left Vertical Slide Index */}
      <div className="hidden lg:flex flex-col items-center gap-4 absolute left-7 top-1/2 -translate-y-1/2 z-20">
        {HERO_SLIDES.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setIndex(idx)}
            aria-label={`View hero slide ${s.id}`}
            className="group flex flex-col items-center gap-2 py-1"
          >
            <span
              className={`text-[11px] font-mono tracking-[0.22em] transition-colors ${
                idx === index
                  ? "text-[#D4BE8C] font-medium"
                  : "text-[#FAF8F5]/40 hover:text-[#FAF8F5]"
              }`}
            >
              {s.id}
            </span>
            {idx === index && (
              <span className="relative h-10 w-px bg-[#FAF8F5]/20 overflow-hidden">
                <motion.span
                  key={`bar-${current.id}`}
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ duration: SLIDE_DURATION_MS / 1000, ease: "linear" }}
                  className="absolute inset-0 origin-top bg-[#D4BE8C]"
                />
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Main Content with Masked Line Reveals */}
      <div className="relative z-20 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-28 py-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.5, ease: LUXURY_EASE }}
            className="max-w-2xl"
          >
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, delay: 0.05, ease: LUXURY_EASE }}
              className="mb-6 inline-flex items-center gap-3"
            >
              <span className="h-px w-8 bg-[#D4BE8C]" aria-hidden="true" />
              <p className="eyebrow text-[#D4BE8C]">{current.eyebrow}</p>
            </motion.div>

            <h1 className="heading-hero text-[#FAF8F5]">
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: "100%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.78, delay: 0.12, ease: LUXURY_EASE }}
                  className="block"
                >
                  {current.headlineLine1}
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: "100%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.82, delay: 0.22, ease: LUXURY_EASE }}
                  className="block italic font-light text-[#D4BE8C]"
                >
                  {current.headlineLine2}
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.34, ease: LUXURY_EASE }}
              className="mt-6 max-w-lg text-sm sm:text-base leading-relaxed text-[#FAF8F5]/82"
            >
              {current.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.44, ease: LUXURY_EASE }}
              className="mt-10 flex flex-wrap items-center gap-4 sm:gap-5"
            >
              <Link
                href={current.primaryCta.href}
                className="btn-luxury-sweep group inline-flex items-center gap-3 bg-[#D4BE8C] px-8 py-4 text-[11px] uppercase tracking-[0.24em] font-semibold text-[#0B0B0B] transition-colors duration-300"
              >
                {current.primaryCta.label}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <Link
                href={current.secondaryCta.href}
                className="group inline-flex items-center gap-3 border border-[#D4BE8C]/55 bg-[#0B0B0B]/35 backdrop-blur-xs px-7 py-4 text-[11px] uppercase tracking-[0.22em] text-[#FAF8F5] hover:border-[#D4BE8C] hover:bg-[#D4BE8C]/12 transition-all duration-300"
              >
                {current.secondaryCta.label}
                <ArrowRight className="h-3.5 w-3.5 text-[#D4BE8C] transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Right Circular Prev / Next Controls */}
      <div className="hidden sm:flex flex-col gap-3 absolute right-7 top-1/2 -translate-y-1/2 z-20">
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next hero slide"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#FAF8F5]/30 bg-[#0B0B0B]/30 backdrop-blur-xs text-[#FAF8F5] hover:border-[#D4BE8C] hover:text-[#D4BE8C] hover:scale-105 transition-all"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous hero slide"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#FAF8F5]/30 bg-[#0B0B0B]/30 backdrop-blur-xs text-[#FAF8F5] hover:border-[#D4BE8C] hover:text-[#D4BE8C] hover:scale-105 transition-all"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
      </div>

      {/* Bottom Scroll, Watch Story Pill & Slide Counter */}
      <div className="absolute bottom-7 left-6 right-6 sm:left-10 sm:right-10 lg:left-28 lg:right-28 z-20 flex items-center justify-between gap-4 text-[11px] uppercase tracking-[0.24em] text-[#FAF8F5]/75">
        <a
          href="#categories"
          className="group inline-flex items-center gap-2.5 hover:text-[#D4BE8C] transition-colors"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#D4BE8C]/40 group-hover:border-[#D4BE8C]">
            <ArrowDown className="h-3 w-3 text-[#D4BE8C] transition-transform duration-300 group-hover:translate-y-0.5" />
          </span>
          <span className="hidden sm:inline">Scroll to Explore</span>
        </a>

        <div className="flex items-center gap-6">
          <a
            href="#craftsmanship"
            className="hidden md:inline-flex items-center gap-2.5 text-[10px] tracking-[0.24em] text-[#FAF8F5]/80 hover:text-[#D4BE8C] transition-colors"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D4BE8C]/60 bg-[#0B0B0B]/40">
              <Play className="h-3 w-3 fill-[#D4BE8C] text-[#D4BE8C] ml-0.5" />
            </span>
            Atelier Craft
          </a>
          <span className="font-mono text-[#D4BE8C]">
            {current.id} <span className="text-[#FAF8F5]/35">/</span> 0{HERO_SLIDES.length}
          </span>
        </div>
      </div>
    </section>
  );
}
