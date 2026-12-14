import React from "react";
import { prisma } from "@/lib/prisma";
import { AdminAttributesClient } from "@/components/AdminAttributesClient";

export const dynamic = "force-dynamic";

export default async function AdminAttributesPage() {
  const attributes = await prisma.attribute.findMany();

  return (
    <div className="space-y-6">
      <div>
        <p className="eyebrow text-[#B69A60]">05 · Filterable Attributes</p>
        <h1 className="heading-section mt-1">Color, Size, Material &amp; Spec Attributes</h1>
        <p className="text-xs text-[#5C534A] mt-1">
          Configure global color swatches, department-specific sizes, materials, and
          specification keys available across product editors and storefront filters.
        </p>
      </div>
      <AdminAttributesClient attributes={attributes} />
    </div>
  );
}
