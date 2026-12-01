import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ShieldCheck, Layers, Sparkles, Scissors } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { CinematicHero } from "@/components/CinematicHero";
import { ProductCard } from "@/components/ProductCard";
import { NewsletterSection } from "@/components/NewsletterSection";
import {
  EditorialReveal,
  ImageMaskReveal,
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

      {/* SECTION 03: SHOP BY CATEGORY — LIGHT IVORY EDITORIAL GRID */}
      <section id="categories" className="bg-[#FFFFFF] py-20 sm:py-28 border-b border-[#E5DFD5]">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <EditorialReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="eyebrow text-[#B69A60]">Shop by Department</p>
              <h2 className="heading-editorial mt-3 text-[#191511]">Explore Our World</h2>
              <p className="mt-3 max-w-xl text-sm sm:text-base text-[#5C534A]">
                A curated selection across five signature departments — clothing, footwear,
                leather goods, fine textiles, and fashion accessories.
              </p>
            </div>
            <CircularCTA href="/shop" label="View All Pieces" variant="dark" />
          </EditorialReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {departments.map((dept, idx) => (
              <EditorialReveal key={dept.id} delay={idx * 0.06}>
                <Link
                  href={`/category/${dept.slug}`}
                  className="group relative block aspect-[3/4] overflow-hidden bg-[#191919]"
                >
                  <Image
                    src={dept.image || "/images/cat-leather-goods.jpg"}
                    alt={dept.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/88 via-[#0B0B0B]/20 to-transparent transition-opacity duration-500 group-hover:from-[#0B0B0B]/92" />
                  <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-3">
                    <div>
                      <h3 className="font-display text-xl tracking-[0.06em] uppercase text-[#FAF8F5] group-hover:text-[#D4BE8C] transition-colors">
                        {dept.name}
                      </h3>
                      <p className="text-[11px] text-[#FAF8F5]/70 mt-1">
                        {categorySubtitles[dept.slug] || dept.description}
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-[#D4BE8C] shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </Link>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 04: NEW ARRIVALS — WARM IVORY BACKGROUND */}
      <section className="bg-[#F3F0E9] py-20 sm:py-28 border-b border-[#E5DFD5]">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <EditorialReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <p className="eyebrow text-[#B69A60]">Just Arrived</p>
              <h2 className="heading-section mt-2 text-[#191511]">New Arrivals</h2>
            </div>
            <Link
              href="/shop/new-arrivals"
              className="group inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#191511] hover:text-[#B69A60] transition-colors"
            >
              Discover New Arrivals
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </EditorialReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
            {newArrivals.map((product, idx) => (
              <EditorialReveal key={product.id} delay={idx * 0.07}>
                <ProductCard product={product} theme="light" />
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 05: FEATURED PRODUCTS — CRISP WHITE STUDIO SHOWCASE */}
      <section className="bg-[#FFFFFF] py-20 sm:py-28 border-b border-[#E5DFD5]">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <EditorialReveal className="text-center max-w-2xl mx-auto mb-14">
            <p className="eyebrow text-[#B69A60]">Atelier Signature Pieces</p>
            <h2 className="heading-editorial mt-3 text-[#191511]">Featured Creations</h2>
            <p className="mt-3 text-sm text-[#5C534A]">
              Defining silhouettes in obsidian leather, brushed champagne-gold, and sculpted
              calfskin. Sample pricing shown for development preview.
            </p>
          </EditorialReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
            {featuredProducts.map((product, idx) => (
              <EditorialReveal key={product.id} delay={idx * 0.07}>
                <ProductCard product={product} theme="light" />
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 07: FEATURED COLLECTIONS — ASYMMETRICAL EDITORIAL SHOWCASE */}
      {featuredCollection && (
        <section className="bg-[#0B0B0B] text-[#FAF8F5] py-24 sm:py-32">
          <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <EditorialReveal className="lg:col-span-5 space-y-6">
                <p className="eyebrow text-[#D4BE8C]">
                  Featured {featuredCollection.type.replace("_", " ")} Collection
                </p>
                <h2 className="heading-hero text-[#FAF8F5]">{featuredCollection.name}</h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#FAF8F5]/75">
                  {featuredCollection.description}
                </p>
                <div className="pt-2">
                  <CircularCTA
                    href={`/collections/${featuredCollection.slug}`}
                    label="Explore the Collection"
                    variant="light"
                  />
                </div>
              </EditorialReveal>

              <ImageMaskReveal className="lg:col-span-7">
                <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#D4BE8C]/20">
                  <Image
                    src={featuredCollection.heroImage}
                    alt={featuredCollection.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-cover"
                  />
                </div>
              </ImageMaskReveal>
            </div>

            {/* Curated Collection Strip */}
            <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-5">
              {featuredCollection.products.map(({ product }, idx) => (
                <EditorialReveal key={product.id} delay={idx * 0.06}>
                  <Link
                    href={`/product/${product.slug}`}
                    className="group block border border-[#FAF8F5]/10 bg-[#191919] overflow-hidden hover:border-[#D4BE8C]/50 transition-colors"
                  >
                    <div className="relative aspect-[4/5] w-full overflow-hidden">
                      <Image
                        src={product.images[0]?.url || "/images/prod-handbag.jpg"}
                        alt={product.name}
                        fill
                        sizes="(max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4 flex items-center justify-between gap-2">
                      <div>
                        <p className="font-display text-lg text-[#FAF8F5] group-hover:text-[#D4BE8C] transition-colors">
                          {product.name}
                        </p>
                        <p className="text-xs text-[#A79B8B] line-clamp-1">
                          {product.subtitle}
                        </p>
                      </div>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D4BE8C]/40 text-[#D4BE8C] group-hover:bg-[#D4BE8C] group-hover:text-[#0B0B0B] transition-colors">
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
                      className="group relative block aspect-[16/9] overflow-hidden border border-[#FAF8F5]/10"
                    >
                      <Image
                        src={col.heroImage}
                        alt={col.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/90 via-[#0B0B0B]/35 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 p-7 flex items-end justify-between gap-4">
                        <div>
                          <p className="eyebrow text-[#D4BE8C]">
                            {col.type.replace("_", " ")}
                          </p>
                          <h3 className="font-display text-3xl text-[#FAF8F5] mt-1">
                            {col.name}
                          </h3>
                          <p className="text-xs text-[#FAF8F5]/75 mt-1 max-w-md line-clamp-2">
                            {col.description}
                          </p>
                        </div>
                        <ArrowRight className="h-5 w-5 text-[#D4BE8C] shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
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
      <section className="bg-[#FAF8F5] py-20 sm:py-28 border-b border-[#E5DFD5]">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <EditorialReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <p className="eyebrow text-[#B69A60]">Most Coveted</p>
              <h2 className="heading-section mt-2 text-[#191511]">Atelier Bestsellers</h2>
              <p className="mt-2 text-xs text-[#5C534A]">
                Curated sample bestsellers — dynamically updated from live order performance.
              </p>
            </div>
            <Link
              href="/shop/bestsellers"
              className="group inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#191511] hover:text-[#B69A60] transition-colors"
            >
              Shop All Bestsellers
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </EditorialReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
            {bestsellers.map((product, idx) => (
              <EditorialReveal key={product.id} delay={idx * 0.07}>
                <ProductCard product={product} theme="light" />
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 08: BRAND STORY & CRAFTSMANSHIP — DARK ESPRESSO / OBSIDIAN EDITORIAL */}
      <section className="bg-[#191919] text-[#FAF8F5] pt-24 pb-16">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pb-20">
            <ImageMaskReveal className="lg:col-span-6">
              <div className="relative aspect-[16/11] w-full overflow-hidden border border-[#D4BE8C]/20">
                <Image
                  src="/images/craftsmanship-main.jpg"
                  alt="Artisan hand-stitching rich espresso-brown full-grain leather"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </ImageMaskReveal>

            <EditorialReveal className="lg:col-span-6 lg:pl-8 space-y-6">
              <p className="eyebrow text-[#D4BE8C]">The R &amp; K Atelier Experience</p>
              <h2 className="heading-editorial text-[#FAF8F5]">
                An Expression of{" "}
                <span className="italic font-light text-[#D4BE8C]">Timeless Craft.</span>
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#FAF8F5]/75">
                Where heritage craftsmanship meets contemporary sophistication. Every leather
                piece, tailored silhouette, and woven textile is designed with purpose, made to
                endure, and meant to be lived in.
              </p>

              <div className="flex flex-wrap items-center gap-8 pt-2">
                <CircularCTA href="/craftsmanship" label="Our Craftsmanship" variant="light" />
                <div className="flex items-center gap-6 text-xs uppercase tracking-[0.2em] text-[#D4BE8C]">
                  <Link href="/about" className="hover:text-[#FAF8F5] transition-colors">
                    Our Story
                  </Link>
                  <span className="text-[#FAF8F5]/20">|</span>
                  <Link href="/materials" className="hover:text-[#FAF8F5] transition-colors">
                    Materials
                  </Link>
                </div>
              </div>
            </EditorialReveal>
          </div>

          {/* 4 Craft Pillars Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-[#FAF8F5]/10 pt-12">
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
              <div key={pillar.title} className="flex items-start gap-4">
                <pillar.icon className="h-5 w-5 text-[#D4BE8C] shrink-0 mt-0.5 stroke-[1.4]" />
                <div>
                  <h3 className="text-sm font-medium text-[#FAF8F5] tracking-wide">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-[#A79B8B] mt-1">{pillar.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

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
