import React from "react";
import { prisma } from "@/lib/prisma";
import { PriceDisplay } from "@/components/PriceDisplay";
import { AdminRefundButton } from "@/components/AdminActionControls";
import { AdminPaymentGatewaysClient } from "@/components/AdminPaymentGatewaysClient";

export const dynamic = "force-dynamic";

export default async function AdminPaymentsPage() {
  const [gateways, payments, refunds] = await Promise.all([
    prisma.paymentGateway.findMany(),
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
    <div className="space-y-10">
      <div>
        <p className="eyebrow text-[#B69A60]">10 · Payment Gateways &amp; Reconciliation</p>
        <h1 className="heading-section mt-1">Payment Gateways, Transactions &amp; Refunds</h1>
        <p className="text-xs text-[#5C534A] mt-1">
          Configure Stripe, Razorpay (INR/UPI), PayPal, Sandbox, and Cash on Delivery, and
          manage live order transactions and refunds.
        </p>
      </div>

      <AdminPaymentGatewaysClient gateways={gateways} />

      <div className="space-y-4">
        <h2 className="font-display text-2xl">Transactions</h2>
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
                  <td className="p-4 font-medium"><PriceDisplay cents={p.amountCents} /></td>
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
                <span className="font-medium"><PriceDisplay cents={r.amountCents} /></span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
