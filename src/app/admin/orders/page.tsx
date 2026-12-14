import React from "react";
import { prisma } from "@/lib/prisma";
import { PriceDisplay } from "@/components/PriceDisplay";
import { AdminOrderStatusControl } from "@/components/AdminActionControls";

export const dynamic = "force-dynamic";

export default async function AdminOrdersPage() {
  const orders = await prisma.order.findMany({
    orderBy: { createdAt: "desc" },
    include: { items: true },
  });

  return (
    <div className="space-y-8">
      <div>
        <p className="eyebrow text-[#B69A60]">05 · Fulfilment</p>
        <h1 className="heading-section mt-1">Order Management</h1>
      </div>

      <div className="bg-white border border-[#E5DFD5] overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-[#E5DFD5] bg-[#FAF8F5] uppercase tracking-[0.16em] text-[#5C534A]">
              <th className="p-4">Order #</th>
              <th className="p-4">Client</th>
              <th className="p-4">Items</th>
              <th className="p-4">Total</th>
              <th className="p-4">Payment</th>
              <th className="p-4">Status &amp; Tracking</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5DFD5]">
            {orders.map((o) => (
              <tr key={o.id}>
                <td className="p-4 font-medium">{o.orderNumber}</td>
                <td className="p-4">
                  {o.shippingName}
                  <span className="block text-[#A79B8B]">
                    {o.shippingCity}, {o.shippingCountry}
                  </span>
                </td>
                <td className="p-4">{o.items.length} piece(s)</td>
                <td className="p-4 font-medium"><PriceDisplay cents={o.totalCents} /></td>
                <td className="p-4">{o.paymentStatus}</td>
                <td className="p-4">
                  <AdminOrderStatusControl
                    orderId={o.id}
                    currentStatus={o.status}
                    currentTracking={o.trackingNumber}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
