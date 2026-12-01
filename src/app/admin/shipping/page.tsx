import React from "react";
import { prisma } from "@/lib/prisma";
import { AdminShippingRowEditor } from "@/components/AdminActionControls";

export const dynamic = "force-dynamic";

export default async function AdminShippingPage() {
  const methods = await prisma.shippingMethod.findMany({ orderBy: { rateCents: "asc" } });

  return (
    <div className="space-y-8">
      <div>
        <p className="eyebrow text-[#B69A60]">08 · Logistics</p>
        <h1 className="heading-section mt-1">Shipping Management</h1>
        <p className="text-xs text-[#5C534A] mt-1">
          Configure shipping tiers, rates (USD), delivery estimates, and active regions.
        </p>
      </div>

      <div className="bg-white border border-[#E5DFD5] divide-y divide-[#E5DFD5]">
        {methods.map((m) => (
          <div
            key={m.id}
            className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div>
              <p className="font-display text-xl">{m.name}</p>
              <p className="text-xs text-[#5C534A]">{m.description}</p>
              <p className="text-[11px] text-[#B69A60] mt-1">Region: {m.regions}</p>
            </div>
            <AdminShippingRowEditor
              id={m.id}
              rateCents={m.rateCents}
              estimatedDays={m.estimatedDays}
              isActive={m.isActive}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
