import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { formatPrice } from "@/lib/currency";
import { ReturnRequestForm } from "@/components/ReturnRequestForm";

export const dynamic = "force-dynamic";

export default async function AccountOrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const user = await getCurrentUser();
  if (!user) return null;

  const { id } = await params;
  const order = await prisma.order.findFirst({
    where: { id, userId: user.id }, // Ownership verification
    include: { items: true, returnRequests: true },
  });

  if (!order) notFound();

  return (
    <div className="bg-white border border-[#E5DFD5] p-6 sm:p-8 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5DFD5] pb-5">
        <div>
          <Link href="/account/orders" className="text-xs text-[#B69A60] hover:underline">
            &larr; Back to Orders
          </Link>
          <h2 className="font-display text-3xl mt-1">{order.orderNumber}</h2>
          <p className="text-xs text-[#5C534A] mt-1">
            Status: <strong>{order.status}</strong> &middot; Payment:{" "}
            <strong>{order.paymentStatus}</strong>
            {order.trackingNumber && ` · Tracking: ${order.trackingNumber}`}
          </p>
        </div>

        <a
          href={`/api/account/orders/${order.id}/invoice`}
          className="border border-[#191511] px-5 py-2.5 text-xs uppercase tracking-[0.2em] hover:bg-[#0B0B0B] hover:text-[#FAF8F5] transition-colors"
        >
          Download Invoice
        </a>
      </div>

      <div>
        <h3 className="text-xs uppercase tracking-[0.2em] text-[#5C534A] mb-3">Items</h3>
        <ul className="divide-y divide-[#E5DFD5]">
          {order.items.map((item) => (
            <li key={item.id} className="py-3 flex justify-between text-sm">
              <div>
                <p className="font-medium">{item.productName}</p>
                <p className="text-xs text-[#5C534A]">
                  {item.variantLabel} &middot; Qty {item.quantity}
                </p>
              </div>
              <span>{formatPrice(item.unitPriceCents * item.quantity)}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-[#E5DFD5] pt-4 text-sm space-y-1.5 max-w-xs ml-auto">
        <div className="flex justify-between text-[#5C534A]">
          <span>Subtotal</span>
          <span>{formatPrice(order.subtotalCents)}</span>
        </div>
        {order.discountCents > 0 && (
          <div className="flex justify-between text-[#50382B]">
            <span>Discount</span>
            <span>−{formatPrice(order.discountCents)}</span>
          </div>
        )}
        <div className="flex justify-between text-[#5C534A]">
          <span>Shipping</span>
          <span>{order.shippingCents === 0 ? "Complimentary" : formatPrice(order.shippingCents)}</span>
        </div>
        <div className="flex justify-between font-medium pt-2 border-t border-[#E5DFD5]">
          <span>Total</span>
          <span>{formatPrice(order.totalCents)}</span>
        </div>
      </div>

      {/* Cancellation / Return Request */}
      <div className="border-t border-[#E5DFD5] pt-6">
        <h3 className="font-display text-xl mb-2">Request Cancellation or Return</h3>
        {order.returnRequests.length > 0 ? (
          <p className="text-xs text-[#50382B]">
            Return request submitted (Status: <strong>{order.returnRequests[0].status}</strong>).
          </p>
        ) : (
          <ReturnRequestForm orderId={order.id} />
        )}
      </div>
    </div>
  );
}
