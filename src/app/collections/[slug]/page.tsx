import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ProductCard } from "@/components/ProductCard";

export const dynamic = "force-dynamic";

export default async function CollectionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = await prisma.collection.findUnique({
    where: { slug },
    include: {
      products: {
        orderBy: { sortOrder: "asc" },
        include: {
          product: {
            include: {
              images: { orderBy: { sortOrder: "asc" } },
              variants: true,
              category: true,
            },
          },
        },
      },
    },
  });

  if (!collection) notFound();

  return (
    <div className="bg-[#FAF8F5] min-h-screen">
      {/* Collection Hero */}
      <section className="relative flex min-h-[60vh] items-end bg-[#0B0B0B] text-[#FAF8F5] pt-28 pb-16">
        <Image
          src={collection.heroImage}
          alt={collection.name}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/40 to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <Link
            href="/collections"
            className="text-xs uppercase tracking-[0.2em] text-[#D4BE8C] hover:text-[#FAF8F5]"
          >
            &larr; All Collections
          </Link>
          <p className="eyebrow text-[#D4BE8C] mt-4">
            {collection.type.replace("_", " ")}
          </p>
          <h1 className="heading-hero mt-2 text-[#FAF8F5]">{collection.name}</h1>
          <p className="mt-4 max-w-2xl text-sm sm:text-base text-[#FAF8F5]/80">
            {collection.description}
          </p>
        </div>
      </section>

      {/* Curated Product Grid */}
      <section className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12 py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          {collection.products.map(({ product }) => (
            <ProductCard key={product.id} product={product} theme="light" />
          ))}
        </div>
      </section>
    </div>
  );
}
