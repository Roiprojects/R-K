import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { CinematicHero } from "@/components/CinematicHero";
import { ProductCard } from "@/components/ProductCard";
import { NewsletterSection } from "@/components/NewsletterSection";
import { BrandLogo } from "@/components/BrandLogo";
import { InteractiveCraftsmanship } from "@/components/InteractiveCraftsmanship";
import {
  EditorialReveal,
  MaskHeading,
  ParallaxImage,
  CircularCTA,
  LuxuryMarquee,
} from "@/components/MotionPrimitives";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [departments, newArrivals, featuredProducts, bestsellers, collections] =
    await Promise.all([
      prisma.category.findMany({
        where: { level: 0, isActive: true },
        orderBy: { sortOrder: "asc" },
      }),
      prisma.product.findMany({
        where: { isActive: true, isNewArrival: true },
        include: { images: { orderBy: { sortOrder: "asc" } }, variants: true, category: true },
        take: 4,
        orderBy: { createdAt: "desc" },
      }),
      prisma.product.findMany({
        where: { isActive: true, isFeatured: true },
        include: { images: { orderBy: { sortOrder: "asc" } }, variants: true, category: true },
        take: 4,
        orderBy: { createdAt: "asc" },
      }),
      prisma.product.findMany({
        where: { isActive: true, isBestseller: true },
        include: { images: { orderBy: { sortOrder: "asc" } }, variants: true, category: true },
        take: 4,
        orderBy: { priceCents: "desc" },
      }),
      prisma.collection.findMany({
        where: { isFeatured: true },
        orderBy: { sortOrder: "asc" },
        include: {
          products: {
            include: { product: { include: { images: { orderBy: { sortOrder: "asc" } } } } },
            take: 4,
            orderBy: { sortOrder: "asc" },
          },
        },
      }),
    ]);

  const featuredCollection = collections[0];
  const secondaryCollections = collections.slice(1, 3);

  const categorySubtitles: Record<string, string> = {
    clothing: "Apparel for every season",
    footwear: "Refined steps, timeless style",
    "leather-goods": "Bags, wallets, belts & more",
    textiles: "Fine fabrics & home linens",
    accessories: "Jewellery, scarves, watches & more",
  };

  return (
    <div className="bg-[#FAF8F5] text-[#191511]">
      {/* SECTION 02: CINEMATIC HERO BANNER */}
      <CinematicHero />

      {/* SECTION 03: SHOP BY DEPARTMENT — ASYMMETRIC MAGAZINE LOOKBOOK ON CRISP WHITE */}
      <section id="categories" className="bg-[#FFFFFF] py-24 sm:py-32 border-b border-[#E5DFD5]">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div>
              <EditorialReveal>
                <p className="eyebrow text-[#B69A60]">Shop by Department</p>
              </EditorialReveal>
              <MaskHeading delay={0.08}>
                <h2 className="heading-editorial mt-3 text-[#191511]">
                  Explore Our <span className="italic font-light text-[#50382B]">World</span>
                </h2>
              </MaskHeading>
              <EditorialReveal delay={0.14}>
                <p className="mt-4 max-w-xl text-sm sm:text-base text-[#5C534A] leading-relaxed">
                  Five signature houses of craft — from architectural leather outerwear and
                  sculpted footwear to structured bags, fine silks, and brushed gold jewellery.
                </p>
              </EditorialReveal>
            </div>
            <EditorialReveal delay={0.18}>
              <CircularCTA href="/shop" label="View Complete Catalogue" variant="dark" />
            </EditorialReveal>
          </div>

          {/* Asymmetric 12-Column Editorial Lookbook Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {departments.map((dept, idx) => {
              // First 2 departments span 6 cols each (grand editorial duo); next 3 span 4 cols each
              const colSpan = idx < 2 ? "md:col-span-6" : "md:col-span-4";
              const aspect = idx < 2 ? "aspect-[16/11]" : "aspect-[4/5]";
              return (
                <EditorialReveal key={dept.id} delay={idx * 0.07} className={colSpan}>
                  <Link
                    href={`/category/${dept.slug}`}
                    className={`editorial-frame group relative block ${aspect} overflow-hidden bg-[#191919]`}
                  >
                    <Image
                      src={dept.image || "/images/cat-leather-goods.jpg"}
                      alt={dept.name}
                      fill
                      sizes={idx < 2 ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, 33vw"}
                      className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.07]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/88 via-[#0B0B0B]/22 to-transparent transition-opacity duration-500 group-hover:from-[#0B0B0B]/94" />

                    {/* Top Index Pill */}
                    <span className="absolute top-5 left-5 font-mono text-[11px] tracking-[0.22em] text-[#D4BE8C]/90">
                      0{idx + 1}
                    </span>

                    {/* Bottom Typography */}
                    <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7 flex items-end justify-between gap-4">
                      <div>
                        <h3 className="font-display text-2xl sm:text-3xl tracking-[0.06em] uppercase text-[#FAF8F5] group-hover:text-[#D4BE8C] transition-colors duration-300">
                          {dept.name}
                        </h3>
                        <p className="text-xs text-[#FAF8F5]/75 mt-1.5">
                          {categorySubtitles[dept.slug] || dept.description}
                        </p>
                      </div>
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D4BE8C]/45 text-[#D4BE8C] transition-all duration-300 group-hover:bg-[#D4BE8C] group-hover:text-[#0B0B0B] group-hover:scale-105">
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </Link>
                </EditorialReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ROYAL MAISON PHILOSOPHY SANCTUARY — HAUTE-COUTURE MODEL BACKDROP + ROYAL GOLD CREST */}
      <section className="relative overflow-hidden bg-[#0B0B0B] py-28 sm:py-36 border-b border-[#D4BE8C]/40">
        {/* Full-Bleed Haute-Couture Editorial Model Photography */}
        <Image
          src="/images/maison-model-bg.jpg"
          alt="Haute-couture editorial model in obsidian leather and flowing bronze-gold silk inside a grand palazzo hall"
          fill
          sizes="100vw"
          className="object-cover object-center scale-[1.02]"
        />

        {/* Editorial Chiaroscuro Vignette + Warm Champagne Atmosphere */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B0B0B]/55 via-[#0B0B0B]/35 to-[#0B0B0B]/65"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,190,140,0.14)_0%,rgba(11,11,11,0.45)_100%)]"
        />

        <div className="relative z-10 mx-auto max-w-[960px] px-5 sm:px-8">
          {/* Outer Royal Double-Bordered Frame Floating Over Editorial Backdrop */}
          <div className="relative border border-[#D4BE8C]/75 bg-[#FAF8F5]/88 backdrop-blur-md p-2.5 sm:p-4 shadow-[0_32px_90px_-18px_rgba(0,0,0,0.65)]">
            <div className="relative border border-[#B69A60]/45 px-6 py-12 sm:px-14 sm:py-16 text-center">
              {/* Four Royal Filigree Corner Ornaments */}
              {[
                "top-3 left-3",
                "top-3 right-3 -scale-x-100",
                "bottom-3 left-3 -scale-y-100",
                "bottom-3 right-3 -scale-x-100 -scale-y-100",
              ].map((pos) => (
                <svg
                  key={pos}
                  viewBox="0 0 48 48"
                  fill="none"
                  aria-hidden="true"
                  className={`pointer-events-none absolute h-9 w-9 sm:h-11 sm:w-11 text-[#B69A60] ${pos}`}
                >
                  <path
                    d="M2 46V12C2 6.5 6.5 2 12 2H46"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M8 38V14C8 10.7 10.7 8 14 8H38"
                    stroke="currentColor"
                    strokeWidth="0.7"
                    strokeOpacity="0.65"
                  />
                  <path
                    d="M12 12L17 17M12 12C15 12 18 9 18 6M12 12C12 15 9 18 6 18"
                    stroke="currentColor"
                    strokeWidth="0.9"
                  />
                  <circle cx="12" cy="12" r="2" fill="currentColor" />
                </svg>
              ))}

              {/* Royal Crowned Crest Lockup with Symmetrical Filigree Hairlines */}
              <EditorialReveal className="flex flex-col items-center">
                {/* Delicate Royal Crown Accent */}
                <svg
                  viewBox="0 0 48 20"
                  fill="none"
                  aria-hidden="true"
                  className="h-4 w-10 text-[#B69A60] mb-2"
                >
                  <path
                    d="M6 17L10 6L18 12L24 3L30 12L38 6L42 17H6Z"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                  />
                  <circle cx="24" cy="2" r="1.3" fill="currentColor" />
                  <circle cx="10" cy="4.5" r="1.1" fill="currentColor" />
                  <circle cx="38" cy="4.5" r="1.1" fill="currentColor" />
                  <path d="M5 19H43" stroke="currentColor" strokeWidth="1" />
                </svg>

                <div className="flex items-center justify-center gap-5 sm:gap-8 w-full max-w-lg">
                  <div className="flex-1 flex items-center gap-2">
                    <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#B69A60]/70" />
                    <span className="h-1.5 w-1.5 rotate-45 bg-[#B69A60]" />
                  </div>
                  <div className="shrink-0 rounded-full border border-[#D4BE8C]/55 bg-[#FFFFFF] p-2.5 shadow-sm">
                    <BrandLogo variant="dark" size="lg" showWordmark={false} />
                  </div>
                  <div className="flex-1 flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rotate-45 bg-[#B69A60]" />
                    <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#B69A60]/70" />
                  </div>
                </div>
              </EditorialReveal>

              {/* Eyebrow */}
              <EditorialReveal delay={0.06}>
                <p className="mt-7 eyebrow text-[#9E7F43]">
                  Maison de Haute Maroquinerie &amp; Pr&ecirc;t-&agrave;-Porter
                </p>
              </EditorialReveal>

              {/* Expressive Royal Manifesto Quote */}
              <EditorialReveal delay={0.12}>
                <blockquote className="mx-auto mt-5 max-w-3xl font-display text-2xl sm:text-4xl lg:text-[2.65rem] leading-[1.22] text-[#191511] italic font-normal">
                  <span className="text-[#B69A60] not-italic mr-1">&ldquo;</span>
                  Quiet architecture for the modern wardrobe &mdash; where every seam is
                  deliberate, and every material is chosen to endure.
                  <span className="text-[#B69A60] not-italic ml-1">&rdquo;</span>
                </blockquote>
              </EditorialReveal>

              {/* Ornamental Gold Divider */}
              <div className="my-8 flex items-center justify-center gap-3">
                <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#B69A60]/70" />
                <span className="h-2 w-2 rotate-45 border border-[#B69A60]" />
                <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#B69A60]/70" />
              </div>

              {/* Three Royal Atelier Pillars */}
              <EditorialReveal delay={0.18}>
                <div className="mx-auto grid max-w-3xl grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-0 sm:divide-x sm:divide-[#D4BE8C]/45 pt-1">
                  <div className="px-5">
                    <p className="font-mono text-[10px] tracking-[0.28em] text-[#B69A60]">
                      I &middot; HERITAGE
                    </p>
                    <p className="font-display text-lg text-[#191511] mt-1">
                      Artisanal Leatherwork
                    </p>
                    <p className="text-xs text-[#5C534A] mt-1">
                      Hand-finished full-grain hides
                    </p>
                  </div>
                  <div className="px-5">
                    <p className="font-mono text-[10px] tracking-[0.28em] text-[#B69A60]">
                      II &middot; PROPORTION
                    </p>
                    <p className="font-display text-lg text-[#191511] mt-1">
                      Sculpted Silhouettes
                    </p>
                    <p className="text-xs text-[#5C534A] mt-1">
                      Architectural tailoring &amp; drape
                    </p>
                  </div>
                  <div className="px-5">
                    <p className="font-mono text-[10px] tracking-[0.28em] text-[#B69A60]">
                      III &middot; PERMANENCE
                    </p>
                    <p className="font-display text-lg text-[#191511] mt-1">
                      Champagne Hardware
                    </p>
                    <p className="text-xs text-[#5C534A] mt-1">
                      Restrained antique-gold detail
                    </p>
                  </div>
                </div>
              </EditorialReveal>

              {/* Signature Footer Lockup + Link */}
              <EditorialReveal delay={0.22} className="mt-9 flex flex-col items-center gap-3">
                <p className="eyebrow text-[#7A6135]">
                  R &amp; K ATELIER &middot; MAISON PHILOSOPHY
                </p>
                <Link
                  href="/about"
                  className="nav-link-underline inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#191511] hover:text-[#9E7F43] transition-colors"
                >
                  Discover the Maison <ArrowRight className="h-3.5 w-3.5 text-[#B69A60]" />
                </Link>
              </EditorialReveal>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04: NEW ARRIVALS — WARM IVORY BACKGROUND */}
      <section className="bg-[#F3F0E9] py-24 sm:py-28 border-b border-[#E5DFD5]">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
            <div>
              <EditorialReveal>
                <p className="eyebrow text-[#B69A60]">Just Arrived</p>
              </EditorialReveal>
              <MaskHeading delay={0.06}>
                <h2 className="heading-editorial mt-2 text-[#191511]">New Arrivals</h2>
              </MaskHeading>
            </div>
            <EditorialReveal delay={0.12}>
              <CircularCTA href="/shop/new-arrivals" label="Discover New Arrivals" variant="dark" />
            </EditorialReveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
            {newArrivals.map((product, idx) => (
              <EditorialReveal key={product.id} delay={idx * 0.08}>
                <ProductCard product={product} theme="light" />
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 05: FEATURED CREATIONS — CRISP WHITE STUDIO SHOWCASE */}
      <section className="bg-[#FFFFFF] py-24 sm:py-28 border-b border-[#E5DFD5]">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <EditorialReveal>
              <p className="eyebrow text-[#B69A60]">Atelier Signature Pieces</p>
            </EditorialReveal>
            <MaskHeading delay={0.08}>
              <h2 className="heading-editorial mt-3 text-[#191511]">Featured Creations</h2>
            </MaskHeading>
            <EditorialReveal delay={0.14}>
              <p className="mt-3 text-sm text-[#5C534A] leading-relaxed">
                Defining silhouettes in obsidian leather, espresso calfskin, and brushed
                champagne gold.
              </p>
            </EditorialReveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
            {featuredProducts.map((product, idx) => (
              <EditorialReveal key={product.id} delay={idx * 0.08}>
                <ProductCard product={product} theme="light" />
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 07: FEATURED COLLECTIONS — CINEMATIC DARK EDITORIAL */}
      {featuredCollection && (
        <section className="bg-[#0B0B0B] text-[#FAF8F5] py-24 sm:py-32">
          <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-5 space-y-6">
                <EditorialReveal>
                  <p className="eyebrow text-[#D4BE8C]">
                    Featured {featuredCollection.type.replace("_", " ")} Collection
                  </p>
                </EditorialReveal>
                <MaskHeading delay={0.08}>
                  <h2 className="heading-hero text-[#FAF8F5]">{featuredCollection.name}</h2>
                </MaskHeading>
                <EditorialReveal delay={0.15}>
                  <p className="text-sm sm:text-base leading-relaxed text-[#FAF8F5]/75">
                    {featuredCollection.description}
                  </p>
                </EditorialReveal>
                <EditorialReveal delay={0.22} className="pt-2">
                  <CircularCTA
                    href={`/collections/${featuredCollection.slug}`}
                    label="Explore the Collection"
                    variant="light"
                  />
                </EditorialReveal>
              </div>

              <div className="lg:col-span-7">
                <ParallaxImage
                  src={featuredCollection.heroImage}
                  alt={featuredCollection.name}
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  aspectClass="aspect-[16/10]"
                  className="border border-[#D4BE8C]/25"
                />
              </div>
            </div>

            {/* Curated Collection Strip */}
            <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-5">
              {featuredCollection.products.map(({ product }, idx) => (
                <EditorialReveal key={product.id} delay={idx * 0.07}>
                  <Link
                    href={`/product/${product.slug}`}
                    className="editorial-frame group block border border-[#FAF8F5]/10 bg-[#151413] overflow-hidden hover:border-[#D4BE8C]/50 transition-colors duration-300"
                  >
                    <div className="relative aspect-[4/5] w-full overflow-hidden">
                      <Image
                        src={product.images[0]?.url || "/images/prod-handbag.jpg"}
                        alt={product.name}
                        fill
                        sizes="(max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4 sm:p-5 flex items-center justify-between gap-2">
                      <div>
                        <p className="font-display text-lg text-[#FAF8F5] group-hover:text-[#D4BE8C] transition-colors">
                          {product.name}
                        </p>
                        <p className="text-xs text-[#A79B8B] line-clamp-1 mt-0.5">
                          {product.subtitle}
                        </p>
                      </div>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D4BE8C]/40 text-[#D4BE8C] group-hover:bg-[#D4BE8C] group-hover:text-[#0B0B0B] transition-all duration-300">
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </Link>
                </EditorialReveal>
              ))}
            </div>

            {/* Secondary Collections (Limited Edition & Curated Edits) */}
            {secondaryCollections.length > 0 && (
              <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 pt-12 border-t border-[#FAF8F5]/10">
                {secondaryCollections.map((col, idx) => (
                  <EditorialReveal key={col.id} delay={idx * 0.1}>
                    <Link
                      href={`/collections/${col.slug}`}
                      className="editorial-frame group relative block aspect-[16/9] overflow-hidden border border-[#FAF8F5]/10"
                    >
                      <Image
                        src={col.heroImage}
                        alt={col.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/92 via-[#0B0B0B]/35 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 p-7 flex items-end justify-between gap-4">
                        <div>
                          <p className="eyebrow text-[#D4BE8C]">
                            {col.type.replace("_", " ")}
                          </p>
                          <h3 className="font-display text-3xl text-[#FAF8F5] mt-1 group-hover:text-[#D4BE8C] transition-colors">
                            {col.name}
                          </h3>
                          <p className="text-xs text-[#FAF8F5]/75 mt-1.5 max-w-md line-clamp-2">
                            {col.description}
                          </p>
                        </div>
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D4BE8C]/50 text-[#D4BE8C] group-hover:bg-[#D4BE8C] group-hover:text-[#0B0B0B] transition-all">
                          <ArrowRight className="h-4 w-4" />
                        </span>
                      </div>
                    </Link>
                  </EditorialReveal>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* SECTION 06: BESTSELLERS — LIGHT PURE IVORY BACKGROUND */}
      <section className="bg-[#FAF8F5] py-24 sm:py-28 border-b border-[#E5DFD5]">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
            <div>
              <EditorialReveal>
                <p className="eyebrow text-[#B69A60]">Most Coveted</p>
              </EditorialReveal>
              <MaskHeading delay={0.06}>
                <h2 className="heading-editorial mt-2 text-[#191511]">Atelier Bestsellers</h2>
              </MaskHeading>
            </div>
            <EditorialReveal delay={0.12}>
              <CircularCTA href="/shop/bestsellers" label="Shop All Bestsellers" variant="dark" />
            </EditorialReveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
            {bestsellers.map((product, idx) => (
              <EditorialReveal key={product.id} delay={idx * 0.08}>
                <ProductCard product={product} theme="light" />
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 08: INTERACTIVE CRAFTSMANSHIP ATELIER (01 / 03 CHAPTERS) */}
      <InteractiveCraftsmanship />

      {/* MARQUEE STRIP */}
      <LuxuryMarquee
        items={[
          "CRAFTSMANSHIP",
          "TIMELESS DESIGN",
          "PREMIUM MATERIALS",
          "CONSCIOUS CREATION",
          "R & K ATELIER",
        ]}
      />

      {/* SECTION 09: NEWSLETTER */}
      <NewsletterSection />
    </div>
  );
}
