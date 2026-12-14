import React from "react";
import { prisma } from "@/lib/prisma";
import { AdminBrandsClient } from "@/components/AdminBrandsClient";

export const dynamic = "force-dynamic";

export default async function AdminBrandsPage() {
  const brands = await prisma.brand.findMany({
    include: { subBrands: true, _count: { select: { products: true } } },
    orderBy: { name: "asc" },
  });

  return (
    <div className="space-y-6">
      <div>
        <p className="eyebrow text-[#B69A60]">04 · House Architecture</p>
        <h1 className="heading-section mt-1">Brands &amp; Sub-Brands</h1>
        <p className="text-xs text-[#5C534A] mt-1">
          Create and manage luxury brands and sub-brands. Every brand has 5 seeded testing
          products ready in Products &amp; Accessories.
        </p>
      </div>
      <AdminBrandsClient brands={brands} />
    </div>
  );
}
