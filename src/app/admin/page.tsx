import React from "react";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { PriceDisplay } from "@/components/PriceDisplay";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const [orders, lowStockVariants, customerCount, productCount, recentAudit] =
    await Promise.all([
      prisma.order.findMany({ orderBy: { createdAt: "desc" }, take: 10 }),
      prisma.productVariant.findMany({
        where: { stock: { lte: 5 } },
        include: { product: { select: { name: true } } },
        take: 6,
      }),
      prisma.user.count({ where: { role: "CUSTOMER" } }),
      prisma.product.count(),
      prisma.auditLog.findMany({ orderBy: { createdAt: "desc" }, take: 8 }),
    ]);

  const paidRevenueCents = orders
    .filter((o) => o.paymentStatus === "PAID")
    .reduce((sum, o) => sum + o.totalCents, 0);

  return (
    <div className="space-y-8">
      <div>
        <p className="eyebrow text-[#B69A60]">01 · Executive Overview</p>
        <h1 className="heading-section mt-1">Atelier Dashboard</h1>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <div className="bg-white border border-[#E5DFD5] p-6">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#5C534A]">Paid Revenue</p>
          <p className="font-display text-3xl mt-2">
            <PriceDisplay cents={paidRevenueCents} />
          </p>
        </div>
        <div className="bg-white border border-[#E5DFD5] p-6">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#5C534A]">Total Orders</p>
          <p className="font-display text-3xl mt-2">{orders.length}</p>
        </div>
        <div className="bg-white border border-[#E5DFD5] p-6">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#5C534A]">Active Catalogue</p>
          <p className="font-display text-3xl mt-2">{productCount} Pieces</p>
        </div>
        <div className="bg-white border border-[#E5DFD5] p-6">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#5C534A]">Low Stock Alerts</p>
          <p className="font-display text-3xl mt-2 text-[#B69A60]">{lowStockVariants.length}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        {/* Recent Orders */}
        <div className="xl:col-span-7 bg-white border border-[#E5DFD5] p-6">
          <div className="flex items-center justify-between border-b border-[#E5DFD5] pb-4 mb-4">
            <h2 className="font-display text-2xl">Recent Orders</h2>
            <Link href="/admin/orders" className="text-xs uppercase tracking-[0.18em] text-[#B69A60]">
              Manage Orders &rarr;
            </Link>
          </div>
          <div className="divide-y divide-[#E5DFD5] text-sm">
            {orders.map((o) => (
              <div key={o.id} className="py-3 flex items-center justify-between gap-4">
                <div>
                  <p className="font-medium">{o.orderNumber}</p>
                  <p className="text-xs text-[#5C534A]">
                    {o.shippingName} &middot; {o.status} ({o.paymentStatus})
                  </p>
                </div>
                <span className="font-medium">
                  <PriceDisplay cents={o.totalCents} />
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Low Stock + Audit Activity */}
        <div className="xl:col-span-5 space-y-6">
          <div className="bg-white border border-[#E5DFD5] p-6">
            <div className="flex items-center justify-between border-b border-[#E5DFD5] pb-3 mb-4">
              <h2 className="font-display text-xl">Low Stock Variants</h2>
              <Link href="/admin/inventory" className="text-xs text-[#B69A60]">
                Update &rarr;
              </Link>
            </div>
            <ul className="space-y-2.5 text-xs">
              {lowStockVariants.map((v) => (
                <li key={v.id} className="flex justify-between gap-3">
                  <span className="truncate">
                    {v.product.name} ({v.colorName} / {v.size})
                  </span>
                  <strong className="text-[#50382B] shrink-0 whitespace-nowrap">{v.stock} left</strong>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-[#E5DFD5] p-6">
            <h2 className="font-display text-xl border-b border-[#E5DFD5] pb-3 mb-4">
              Audit Log ({customerCount} Customers)
            </h2>
            <ul className="space-y-2.5 text-xs text-[#5C534A]">
              {recentAudit.map((log) => (
                <li key={log.id}>
                  <span className="font-medium text-[#191511]">{log.action}</span> —{" "}
                  {log.details}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
