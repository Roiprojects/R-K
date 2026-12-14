import React from "react";
import { prisma } from "@/lib/prisma";
import {
  AdminCategoriesClient,
  AdminDeleteCategoryBtn,
} from "@/components/AdminCategoriesClient";

export const dynamic = "force-dynamic";

export default async function AdminCategoriesPage() {
  const [departments, allCategories] = await Promise.all([
    prisma.category.findMany({
      where: { level: 0 },
      orderBy: { sortOrder: "asc" },
      include: {
        children: {
          orderBy: { sortOrder: "asc" },
          include: {
            children: {
              orderBy: { sortOrder: "asc" },
              include: { _count: { select: { products: true } } },
            },
          },
        },
      },
    }),
    prisma.category.findMany({ orderBy: { fullPath: "asc" } }),
  ]);

  return (
    <div className="space-y-8">
      <div>
        <p className="eyebrow text-[#B69A60]">03 · Taxonomy</p>
        <h1 className="heading-section mt-1">Category &amp; Sub-Category Hierarchy</h1>
        <p className="text-xs text-[#5C534A] mt-1">
          Add or manage departments, groups, and sub-categories across Clothing, Footwear,
          Leather Goods, Textiles, and Accessories.
        </p>
      </div>

      <AdminCategoriesClient allCategories={allCategories} />

      <div className="space-y-6">
        {departments.map((dept) => (
          <div key={dept.id} className="bg-white border border-[#E5DFD5] p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[#E5DFD5] pb-3">
              <div className="flex items-center gap-2">
                <h2 className="font-display text-2xl">{dept.name}</h2>
                <AdminDeleteCategoryBtn id={dept.id} name={dept.name} />
              </div>
              {dept.trademarkRef && (
                <span className="text-[11px] uppercase tracking-[0.18em] text-[#B69A60]">
                  Internal Ref: {dept.trademarkRef}
                </span>
              )}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {dept.children.map((group) => (
                <div key={group.id}>
                  <h3 className="text-xs uppercase tracking-[0.18em] font-semibold text-[#191511] mb-2 flex items-center">
                    <span>{group.name}</span>
                    <AdminDeleteCategoryBtn id={group.id} name={group.name} />
                  </h3>
                  <ul className="space-y-1.5 text-xs text-[#5C534A]">
                    {group.children.map((sub) => (
                      <li key={sub.id} className="flex justify-between items-center">
                        <span>
                          {sub.name}
                          <AdminDeleteCategoryBtn id={sub.id} name={sub.name} />
                        </span>
                        <span className="text-[#A79B8B]">({sub._count.products})</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
