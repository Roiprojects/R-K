import React from "react";
import { prisma } from "@/lib/prisma";
import {
  AdminCreateCouponForm,
  AdminToggleCouponButton,
} from "@/components/AdminActionControls";

export const dynamic = "force-dynamic";

export default async function AdminPromotionsPage() {
  const [coupons, collections] = await Promise.all([
    prisma.coupon.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.collection.findMany({ orderBy: { sortOrder: "asc" } }),
  ]);

  return (
    <div className="space-y-8">
      <div>
        <p className="eyebrow text-[#B69A60]">09 · Merchandising</p>
        <h1 className="heading-section mt-1">Promotions, Coupons &amp; Collections</h1>
      </div>

      <AdminCreateCouponForm />

      <div className="bg-white border border-[#E5DFD5] overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-[#E5DFD5] bg-[#FAF8F5] uppercase tracking-[0.16em] text-[#5C534A]">
              <th className="p-4">Code</th>
              <th className="p-4">Description</th>
              <th className="p-4">Benefit</th>
              <th className="p-4">Redemptions</th>
              <th className="p-4">Status</th>
              <th className="p-4">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5DFD5]">
            {coupons.map((c) => (
              <tr key={c.id}>
                <td className="p-4 font-mono font-semibold">{c.code}</td>
                <td className="p-4">{c.description}</td>
                <td className="p-4">
                  {c.discountType === "PERCENT"
                    ? `${c.discountValue}%`
                    : `$${(c.discountValue / 100).toFixed(2)}`}
                </td>
                <td className="p-4">{c.usedCount}</td>
                <td className="p-4">{c.isActive ? "Active" : "Paused"}</td>
                <td className="p-4">
                  <AdminToggleCouponButton id={c.id} isActive={c.isActive} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bg-white border border-[#E5DFD5] p-6">
        <h2 className="font-display text-2xl mb-4">Featured Collections</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          {collections.map((col) => (
            <div key={col.id} className="border border-[#E5DFD5] p-4 space-y-1">
              <p className="uppercase tracking-[0.18em] text-[#B69A60]">
                {col.type.replace("_", " ")}
              </p>
              <p className="font-display text-lg">{col.name}</p>
              <p className="text-[#5C534A]">{col.subtitle}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
