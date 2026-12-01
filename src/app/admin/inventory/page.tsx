import React from "react";
import { prisma } from "@/lib/prisma";
import { AdminStockEditor } from "@/components/AdminActionControls";

export const dynamic = "force-dynamic";

export default async function AdminInventoryPage() {
  const variants = await prisma.productVariant.findMany({
    include: { product: { select: { name: true } } },
    orderBy: { stock: "asc" },
  });

  return (
    <div className="space-y-8">
      <div>
        <p className="eyebrow text-[#B69A60]">04 · Stock Control</p>
        <h1 className="heading-section mt-1">Inventory Management</h1>
      </div>

      <div className="bg-white border border-[#E5DFD5] overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-[#E5DFD5] bg-[#FAF8F5] uppercase tracking-[0.16em] text-[#5C534A]">
              <th className="p-4">Product</th>
              <th className="p-4">SKU</th>
              <th className="p-4">Variant</th>
              <th className="p-4">Alert Status</th>
              <th className="p-4">Update Stock</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5DFD5]">
            {variants.map((v) => (
              <tr key={v.id}>
                <td className="p-4 font-medium">{v.product.name}</td>
                <td className="p-4 font-mono">{v.sku}</td>
                <td className="p-4 text-[#5C534A]">
                  {v.colorName} / {v.size}
                </td>
                <td className="p-4">
                  {v.stock === 0 ? (
                    <span className="text-red-700 font-medium">Out of Stock</span>
                  ) : v.stock <= v.lowStockThreshold ? (
                    <span className="text-amber-700 font-medium">Low Stock</span>
                  ) : (
                    <span className="text-[#50382B]">Healthy</span>
                  )}
                </td>
                <td className="p-4">
                  <AdminStockEditor variantId={v.id} initialStock={v.stock} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
