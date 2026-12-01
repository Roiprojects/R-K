import React from "react";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { formatPrice } from "@/lib/currency";

export const dynamic = "force-dynamic";

export default async function AccountDashboardPage() {
  const user = await getCurrentUser();
  if (!user) return null;

  const [orders, addressCount, returnCount] = await Promise.all([
    prisma.order.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      take: 3,
      include: { items: true },
    }),
    prisma.address.count({ where: { userId: user.id } }),
    prisma.returnRequest.count({ where: { userId: user.id } }),
  ]);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white border border-[#E5DFD5] p-6">
          <p className="eyebrow text-[#B69A60]">Orders</p>
          <p className="font-display text-4xl mt-2">{orders.length}</p>
          <Link href="/account/orders" className="text-xs text-[#5C534A] underline mt-2 inline-block">
            View order history
          </Link>
        </div>
        <div className="bg-white border border-[#E5DFD5] p-6">
          <p className="eyebrow text-[#B69A60]">Saved Addresses</p>
          <p className="font-display text-4xl mt-2">{addressCount}</p>
          <Link href="/account/addresses" className="text-xs text-[#5C534A] underline mt-2 inline-block">
            Manage address book
          </Link>
        </div>
        <div className="bg-white border border-[#E5DFD5] p-6">
          <p className="eyebrow text-[#B69A60]">Return Requests</p>
          <p className="font-display text-4xl mt-2">{returnCount}</p>
          <Link href="/account/returns" className="text-xs text-[#5C534A] underline mt-2 inline-block">
            View returns
          </Link>
        </div>
      </div>

      <div className="bg-white border border-[#E5DFD5] p-6 sm:p-8">
        <div className="flex items-center justify-between border-b border-[#E5DFD5] pb-4 mb-5">
          <h2 className="font-display text-2xl">Recent Orders</h2>
          <Link href="/account/orders" className="text-xs uppercase tracking-[0.18em] text-[#B69A60]">
            View All
          </Link>
        </div>
        {orders.length === 0 ? (
          <p className="text-sm text-[#5C534A]">
            You have not placed an order yet.{" "}
            <Link href="/shop" className="underline text-[#191511]">
              Explore the catalogue
            </Link>
            .
          </p>
        ) : (
          <div className="divide-y divide-[#E5DFD5]">
            {orders.map((order) => (
              <div
                key={order.id}
                className="py-4 flex flex-wrap items-center justify-between gap-4 text-sm"
              >
                <div>
                  <p className="font-medium text-[#191511]">{order.orderNumber}</p>
                  <p className="text-xs text-[#5C534A]">
                    {order.createdAt.toISOString().slice(0, 10)} &middot; {order.items.length}{" "}
                    item(s) &middot; {order.status}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-medium">{formatPrice(order.totalCents)}</span>
                  <Link
                    href={`/account/orders/${order.id}`}
                    className="border border-[#191511] px-3.5 py-1.5 text-[11px] uppercase tracking-[0.18em] hover:bg-[#0B0B0B] hover:text-[#FAF8F5]"
                  >
                    Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
