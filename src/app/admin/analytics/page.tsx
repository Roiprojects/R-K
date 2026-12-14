import React from "react";
import { prisma } from "@/lib/prisma";
import { PriceDisplay } from "@/components/PriceDisplay";

export const dynamic = "force-dynamic";

export default async function AdminAnalyticsPage() {
  const [orders, variants, subscribers, customerCount] = await Promise.all([
    prisma.order.findMany({ include: { items: true } }),
    prisma.productVariant.findMany({ include: { product: { select: { name: true } } } }),
    prisma.newsletterSubscriber.count(),
    prisma.user.count({ where: { role: "CUSTOMER" } }),
  ]);

  const paidOrders = orders.filter((o) => o.paymentStatus === "PAID");
  const grossRevenue = paidOrders.reduce((s, o) => s + o.totalCents, 0);
  const avgOrderValue = paidOrders.length > 0 ? Math.round(grossRevenue / paidOrders.length) : 0;
  const totalUnitsInStock = variants.reduce((s, v) => s + v.stock, 0);

  return (
    <div className="space-y-8">
      <div>
        <p className="eyebrow text-[#B69A60]">12 · Intelligence</p>
        <h1 className="heading-section mt-1">Reports &amp; Analytics</h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <div className="bg-white border border-[#E5DFD5] p-6">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#5C534A]">Gross Paid Sales</p>
          <p className="font-display text-3xl mt-2"><PriceDisplay cents={grossRevenue} /></p>
        </div>
        <div className="bg-white border border-[#E5DFD5] p-6">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#5C534A]">Average Order Value</p>
          <p className="font-display text-3xl mt-2"><PriceDisplay cents={avgOrderValue} /></p>
        </div>
        <div className="bg-white border border-[#E5DFD5] p-6">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#5C534A]">Units in Inventory</p>
          <p className="font-display text-3xl mt-2">{totalUnitsInStock}</p>
        </div>
        <div className="bg-white border border-[#E5DFD5] p-6">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#5C534A]">Clients &amp; Subscribers</p>
          <p className="font-display text-3xl mt-2">
            {customerCount} / {subscribers}
          </p>
        </div>
      </div>
    </div>
  );
}
