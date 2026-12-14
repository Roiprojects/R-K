import React from "react";
import { prisma } from "@/lib/prisma";
import { AdminProductsManager } from "@/components/AdminProductsManager";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const [products, categories, brands, attributes, regions] = await Promise.all([
    prisma.product.findMany({
      include: { category: true, brand: true, subBrand: true, variants: true, images: true },
      orderBy: { createdAt: "desc" },
    }),
    prisma.category.findMany({ orderBy: { fullPath: "asc" } }),
    prisma.brand.findMany({ include: { subBrands: true }, orderBy: { name: "asc" } }),
    prisma.attribute.findMany({ where: { isActive: true } }),
    prisma.region.findMany({ where: { isActive: true } }),
  ]);

  const colorAttrs = attributes
    .filter((a) => a.type === "COLOR")
    .map((a) => ({ name: a.name, value: a.value }));
  const sizeAttrs = attributes
    .filter((a) => a.type === "SIZE")
    .map((a) => ({ name: a.name, value: a.value, departmentSlug: a.departmentSlug }));

  return (
    <div className="space-y-6">
      <div>
        <p className="eyebrow text-[#B69A60]">02 · Catalogue &amp; Accessories</p>
        <h1 className="heading-section mt-1">Products &amp; Accessories Manager</h1>
        <p className="text-xs text-[#5C534A] mt-1">
          Includes 12 flagship luxury pieces + 20 Testing products (5 per brand across all
          departments &amp; accessories). Click Edit on any product to adjust multi-currency
          pricing, variants, or specifications.
        </p>
      </div>

      <AdminProductsManager
        products={products}
        categories={categories}
        brands={brands}
        colorAttrs={colorAttrs}
        sizeAttrs={sizeAttrs}
        regions={regions}
      />
    </div>
  );
}
