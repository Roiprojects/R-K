import React from "react";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { formatPrice } from "@/lib/currency";

export const dynamic = "force-dynamic";

export default async function AccountOrdersPage() {
  const user = await getCurrentUser();
  if (!user) return null;

  const orders = await prisma.order.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    include: { items: true },
  });

  return (
    <div className="bg-white border border-[#E5DFD5] p-6 sm:p-8">
      <h2 className="font-display text-2xl border-b border-[#E5DFD5] pb-4 mb-6">
        My Orders
      </h2>

      {orders.length === 0 ? (
        <p className="text-sm text-[#5C534A]">No orders found yet.</p>
      ) : (
        <div className="divide-y divide-[#E5DFD5]">
          {orders.map((order) => (
            <div
              key={order.id}
              className="py-5 flex flex-wrap items-center justify-between gap-4"
            >
              <div>
                <p className="font-medium text-[#191511]">{order.orderNumber}</p>
                <p className="text-xs text-[#5C534A] mt-0.5">
                  Placed {order.createdAt.toISOString().slice(0, 10)} &middot;{" "}
                  {order.items.length} piece(s) &middot; Status:{" "}
                  <strong>{order.status}</strong> ({order.paymentStatus})
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium">{formatPrice(order.totalCents)}</span>
                <a
                  href={`/api/account/orders/${order.id}/invoice`}
                  className="border border-[#E5DFD5] px-3 py-1.5 text-[11px] uppercase tracking-[0.16em] hover:border-[#B69A60]"
                >
                  Invoice
                </a>
                <Link
                  href={`/account/orders/${order.id}`}
                  className="bg-[#0B0B0B] px-3.5 py-1.5 text-[11px] uppercase tracking-[0.16em] text-[#FAF8F5] hover:bg-[#302018]"
                >
                  Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
