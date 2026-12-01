import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { prisma } from "@/lib/prisma";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Collections",
  description: "Explore Seasonal, Limited Edition, and Curated Edit collections by R & K ATELIER.",
};

export const dynamic = "force-dynamic";

export default async function CollectionsPage() {
  const collections = await prisma.collection.findMany({
    orderBy: { sortOrder: "asc" },
    include: { _count: { select: { products: true } } },
  });

  return (
    <div className="bg-[#FAF8F5] pt-28 sm:pt-32 pb-24 min-h-screen">
      <div className="border-b border-[#E5DFD5] bg-white py-12">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <p className="eyebrow text-[#B69A60]">Editorial Capsules</p>
          <h1 className="heading-editorial mt-2 text-[#191511]">Collections</h1>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#5C534A]">
            Seasonal narratives, limited editions, and curated edits expressing the quiet
            architecture of R &amp; K ATELIER.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12 pt-14 space-y-16">
        {collections.map((col, idx) => (
          <div
            key={col.id}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center border-b border-[#E5DFD5] pb-16 last:border-b-0"
          >
            <div
              className={`lg:col-span-7 ${idx % 2 === 1 ? "lg:order-2" : ""}`}
            >
              <Link
                href={`/collections/${col.slug}`}
                className="group relative block aspect-[16/10] w-full overflow-hidden bg-[#191919]"
              >
                <Image
                  src={col.heroImage}
                  alt={col.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </Link>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <p className="eyebrow text-[#B69A60]">{col.type.replace("_", " ")}</p>
              <h2 className="heading-editorial text-[#191511]">{col.name}</h2>
              {col.subtitle && (
                <p className="text-xs uppercase tracking-[0.2em] text-[#5C534A]">
                  {col.subtitle}
                </p>
              )}
              <p className="text-sm sm:text-base leading-relaxed text-[#5C534A]">
                {col.description}
              </p>
              <p className="text-xs text-[#A79B8B]">
                {col._count.products} curated pieces
              </p>
              <div className="pt-2">
                <Link
                  href={`/collections/${col.slug}`}
                  className="group inline-flex items-center gap-3 bg-[#0B0B0B] px-7 py-3.5 text-xs uppercase tracking-[0.22em] text-[#FAF8F5] hover:bg-[#302018] transition-colors"
                >
                  Explore Collection
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
