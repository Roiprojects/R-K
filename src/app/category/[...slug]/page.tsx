import React from "react";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { CatalogShell } from "@/components/CatalogShell";
import { queryCatalogue } from "@/app/shop/page";

export const dynamic = "force-dynamic";

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string[] }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { slug } = await params;
  const resolvedSearch = await searchParams;
  const fullPath = slug.join("/");

  const category = await prisma.category.findUnique({
    where: { fullPath },
    include: {
      parent: { include: { parent: true } },
      children: {
        where: { isActive: true },
        orderBy: { sortOrder: "asc" },
        include: { children: { where: { isActive: true }, orderBy: { sortOrder: "asc" } } },
      },
    },
  });

  if (!category) {
    notFound();
  }

  // Gather this category ID + all descendant category IDs
  const categoryIds: string[] = [category.id];
  for (const child of category.children) {
    categoryIds.push(child.id);
    for (const grand of child.children) {
      categoryIds.push(grand.id);
    }
  }

  const data = await queryCatalogue(resolvedSearch, {
    categoryId: { in: categoryIds },
  });

  const breadcrumbs: { label: string; href?: string }[] = [
    { label: "Home", href: "/" },
    { label: "Shop", href: "/shop" },
  ];
  if (category.parent?.parent) {
    breadcrumbs.push({
      label: category.parent.parent.name,
      href: `/category/${category.parent.parent.fullPath}`,
    });
  }
  if (category.parent) {
    breadcrumbs.push({
      label: category.parent.name,
      href: `/category/${category.parent.fullPath}`,
    });
  }
  breadcrumbs.push({ label: category.name });

  const subcategories = category.children.map((c) => ({
    name: c.name,
    href: `/category/${c.fullPath}`,
  }));

  return (
    <CatalogShell
      title={category.name}
      eyebrow="Department"
      description={
        category.description ||
        `Explore curated ${category.name.toLowerCase()} crafted for R & K ATELIER.`
      }
      breadcrumbs={breadcrumbs}
      subcategories={subcategories}
      {...data}
    />
  );
}
