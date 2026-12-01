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

      {/* EDITORIAL MAISON INTERLUDE — PURE IVORY */}
      <section className="bg-[#FAF8F5] py-20 sm:py-24 border-b border-[#E5DFD5]">
        <div className="mx-auto max-w-4xl px-6 text-center space-y-6">
          <EditorialReveal className="flex justify-center">
            <BrandLogo variant="dark" size="lg" showWordmark={false} />
          </EditorialReveal>
          <MaskHeading delay={0.08}>
            <blockquote className="font-display text-2xl sm:text-4xl leading-snug text-[#191511] italic font-light">
              &ldquo;Quiet architecture for the modern wardrobe — where every seam is
              deliberate, and every material is chosen to endure.&rdquo;
            </blockquote>
          </MaskHeading>
          <EditorialReveal delay={0.16}>
            <div className="gold-hairline mx-auto w-32" />
            <p className="mt-4 eyebrow text-[#B69A60]">R &amp; K ATELIER · Maison Philosophy</p>
          </EditorialReveal>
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
