import React from "react";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AdminCustomersPage() {
  const [customers, messages] = await Promise.all([
    prisma.user.findMany({
      where: { role: "CUSTOMER" },
      include: { _count: { select: { orders: true, addresses: true } } },
      orderBy: { createdAt: "desc" },
    }),
    prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" }, take: 10 }),
  ]);

  return (
    <div className="space-y-8">
      <div>
        <p className="eyebrow text-[#B69A60]">06 · Client Directory</p>
        <h1 className="heading-section mt-1">Customer Management</h1>
      </div>

      <div className="bg-white border border-[#E5DFD5] overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-[#E5DFD5] bg-[#FAF8F5] uppercase tracking-[0.16em] text-[#5C534A]">
              <th className="p-4">Client Name</th>
              <th className="p-4">Email</th>
              <th className="p-4">Orders</th>
              <th className="p-4">Addresses</th>
              <th className="p-4">Joined</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5DFD5]">
            {customers.map((c) => (
              <tr key={c.id}>
                <td className="p-4 font-medium">{c.name}</td>
                <td className="p-4">{c.email}</td>
                <td className="p-4">{c._count.orders}</td>
                <td className="p-4">{c._count.addresses}</td>
                <td className="p-4">{c.createdAt.toISOString().slice(0, 10)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bg-white border border-[#E5DFD5] p-6">
        <h2 className="font-display text-2xl mb-4">Concierge Support Enquiries</h2>
        {messages.length === 0 ? (
          <p className="text-xs text-[#5C534A]">No customer support messages yet.</p>
        ) : (
          <div className="divide-y divide-[#E5DFD5] text-xs">
            {messages.map((m) => (
              <div key={m.id} className="py-3">
                <p className="font-medium">
                  {m.subject} — {m.name} ({m.email})
                </p>
                <p className="text-[#5C534A] mt-1">{m.message}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
