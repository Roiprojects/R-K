import React from "react";
import { prisma } from "@/lib/prisma";
import { AdminCmsPageEditor } from "@/components/AdminActionControls";

export const dynamic = "force-dynamic";

export default async function AdminCmsPage() {
  const pages = await prisma.cmsPage.findMany({ orderBy: { category: "asc" } });

  return (
    <div className="space-y-8">
      <div>
        <p className="eyebrow text-[#B69A60]">10 · Content Management</p>
        <h1 className="heading-section mt-1">Website CMS</h1>
        <p className="text-xs text-[#5C534A] mt-1">
          Edit legal policies, shipping/returns text, and editorial journal entries live.
        </p>
      </div>

      <div className="space-y-6">
        {pages.map((page) => (
          <div key={page.id} className="bg-white border border-[#E5DFD5] p-6 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#B69A60]">
                {page.category} &middot; /{page.slug}
              </span>
              <span className="text-[11px] text-[#A79B8B]">
                Updated {page.updatedAt.toISOString().slice(0, 10)}
              </span>
            </div>
            <AdminCmsPageEditor
              id={page.id}
              initialTitle={page.title}
              initialContent={page.content}
              initialDraft={page.isDraft}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
