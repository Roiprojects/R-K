import React from "react";
import { prisma } from "@/lib/prisma";
import { AdminLocalizationClient } from "@/components/AdminLocalizationClient";

export const dynamic = "force-dynamic";

export default async function AdminLocalizationPage() {
  const regions = await prisma.region.findMany();

  return (
    <div className="space-y-6">
      <div>
        <p className="eyebrow text-[#B69A60]">06 · Global Commerce</p>
        <h1 className="heading-section mt-1">Countries, Languages &amp; Currencies</h1>
        <p className="text-xs text-[#5C534A] mt-1">
          Control global regions, languages, and live currency exchange rates. When a customer
          switches between USA (USD $), India (INR ₹), UK (GBP £), France (EUR €), UAE (AED),
          Japan (JPY ¥), or any custom country, every storefront price updates automatically.
        </p>
      </div>
      <AdminLocalizationClient regions={regions} />
    </div>
  );
}
