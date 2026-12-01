import React from "react";
import { prisma } from "@/lib/prisma";
import { CatalogShell } from "@/components/CatalogShell";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shop All",
  description: "Explore the complete R & K ATELIER luxury catalogue across five departments.",
};

export const dynamic = "force-dynamic";

export async function queryCatalogue(
  searchParams: Record<string, string | string[] | undefined>,
  extraWhere: Record<string, unknown> = {}
) {
  const color = typeof searchParams.color === "string" ? searchParams.color : undefined;
  const size = typeof searchParams.size === "string" ? searchParams.size : undefined;
  const price = typeof searchParams.price === "string" ? searchParams.price : undefined;
  const inStock = searchParams.inStock === "1";
  const sort = typeof searchParams.sort === "string" ? searchParams.sort : "featured";
  const page = Math.max(1, Number(searchParams.page) || 1);
  const perPage = 12;

  const where: Record<string, unknown> = {
    isActive: true,
    ...extraWhere,
  };

  if (price && price.includes("-")) {
    const [min, max] = price.split("-").map(Number);
    if (!Number.isNaN(min) && !Number.isNaN(max)) {
      where.priceCents = { gte: min, lte: max };
    }
  }

  const variantFilter: Record<string, unknown> = {};
  if (color) variantFilter.colorName = color;
  if (size) variantFilter.size = size;
  if (inStock) variantFilter.stock = { gt: 0 };
  if (Object.keys(variantFilter).length > 0) {
    where.variants = { some: variantFilter };
  }

  let orderBy: Record<string, string> = { createdAt: "desc" };
  if (sort === "price-asc") orderBy = { priceCents: "asc" };
  if (sort === "price-desc") orderBy = { priceCents: "desc" };
  if (sort === "featured") orderBy = { isFeatured: "desc" };

  const [products, totalCount, allVariants] = await Promise.all([
    prisma.product.findMany({
      where,
      include: {
        images: { orderBy: { sortOrder: "asc" } },
        variants: true,
        category: true,
      },
      orderBy,
      skip: (page - 1) * perPage,
      take: perPage,
    }),
    prisma.product.count({ where }),
    prisma.productVariant.findMany({
      select: { colorName: true, size: true },
    }),
  ]);

  const availableColors = Array.from(new Set(allVariants.map((v) => v.colorName)));
  const availableSizes = Array.from(new Set(allVariants.map((v) => v.size)));

  return {
    products,
    totalCount,
    currentPage: page,
    totalPages: Math.max(1, Math.ceil(totalCount / perPage)),
    availableColors,
    availableSizes,
  };
}

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const data = await queryCatalogue(params);
  const departments = await prisma.category.findMany({
    where: { level: 0, isActive: true },
    orderBy: { sortOrder: "asc" },
  });

  return (
    <CatalogShell
      title="All Creations"
      eyebrow="R & K ATELIER Catalogue"
      description="Explore timeless luxury across Clothing, Footwear, Leather Goods, Textiles, and Fashion Accessories."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Shop All" }]}
      subcategories={departments.map((d) => ({ name: d.name, href: `/category/${d.slug}` }))}
      {...data}
    />
  );
}
