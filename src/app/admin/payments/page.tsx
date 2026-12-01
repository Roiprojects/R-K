import React from "react";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/currency";
import { AdminRefundButton } from "@/components/AdminActionControls";

export const dynamic = "force-dynamic";

export default async function AdminPaymentsPage() {
  const [payments, refunds] = await Promise.all([
    prisma.payment.findMany({
      include: { order: { select: { id: true, orderNumber: true, paymentStatus: true } } },
      orderBy: { createdAt: "desc" },
    }),
    prisma.refund.findMany({
      include: { order: { select: { orderNumber: true } } },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  return (
    <div className="space-y-8">
      <div>
        <p className="eyebrow text-[#B69A60]">07 · Financial Reconciliation</p>
        <h1 className="heading-section mt-1">Payments &amp; Refunds</h1>
      </div>

      <div className="bg-white border border-[#E5DFD5] overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-[#E5DFD5] bg-[#FAF8F5] uppercase tracking-[0.16em] text-[#5C534A]">
              <th className="p-4">Order</th>
              <th className="p-4">Provider</th>
              <th className="p-4">Reference</th>
              <th className="p-4">Amount</th>
              <th className="p-4">Status</th>
              <th className="p-4">Refund</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5DFD5]">
            {payments.map((p) => (
              <tr key={p.id}>
                <td className="p-4 font-medium">{p.order.orderNumber}</td>
                <td className="p-4 uppercase">{p.provider}</td>
                <td className="p-4 font-mono">{p.providerRef}</td>
                <td className="p-4 font-medium">{formatPrice(p.amountCents)}</td>
                <td className="p-4">{p.status}</td>
                <td className="p-4">
                  <AdminRefundButton
                    orderId={p.order.id}
                    disabled={p.order.paymentStatus === "REFUNDED" || p.status !== "SUCCEEDED"}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {refunds.length > 0 && (
        <div className="bg-white border border-[#E5DFD5] p-6">
          <h2 className="font-display text-2xl mb-4">Processed Refunds</h2>
          <ul className="divide-y divide-[#E5DFD5] text-xs">
            {refunds.map((r) => (
              <li key={r.id} className="py-3 flex justify-between">
                <span>
                  {r.order.orderNumber} — {r.reason} (by {r.processedBy})
                </span>
                <span className="font-medium">{formatPrice(r.amountCents)}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
