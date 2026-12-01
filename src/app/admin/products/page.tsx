import React from "react";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/currency";
import {
  AdminCreateProductForm,
  AdminToggleProductButton,
} from "@/components/AdminActionControls";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const [products, categories] = await Promise.all([
    prisma.product.findMany({
      include: { category: true, variants: true },
      orderBy: { createdAt: "desc" },
    }),
    prisma.category.findMany({ where: { level: 2 }, orderBy: { fullPath: "asc" } }),
  ]);

  return (
    <div className="space-y-8">
      <div>
        <p className="eyebrow text-[#B69A60]">02 · Catalogue</p>
        <h1 className="heading-section mt-1">Product Management</h1>
      </div>

      <AdminCreateProductForm categories={categories} />

      <div className="bg-white border border-[#E5DFD5] overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-[#E5DFD5] bg-[#FAF8F5] uppercase tracking-[0.16em] text-[#5C534A]">
              <th className="p-4">Piece</th>
              <th className="p-4">SKU</th>
              <th className="p-4">Category</th>
              <th className="p-4">Price</th>
              <th className="p-4">Total Stock</th>
              <th className="p-4">Status</th>
              <th className="p-4">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5DFD5]">
            {products.map((p) => {
              const totalStock = p.variants.reduce((s, v) => s + v.stock, 0);
              return (
                <tr key={p.id}>
                  <td className="p-4 font-medium text-sm">{p.name}</td>
                  <td className="p-4 font-mono">{p.sku}</td>
                  <td className="p-4 text-[#5C534A]">{p.category.fullPath}</td>
                  <td className="p-4 font-medium">{formatPrice(p.priceCents)}</td>
                  <td className="p-4">{totalStock} ({p.variants.length} variants)</td>
                  <td className="p-4">{p.isActive ? "Active" : "Hidden"}</td>
                  <td className="p-4">
                    <AdminToggleProductButton id={p.id} isActive={p.isActive} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
