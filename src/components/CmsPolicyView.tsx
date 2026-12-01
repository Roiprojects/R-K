import React from "react";
import { prisma } from "@/lib/prisma";

export async function CmsPolicyView({
  slug,
  fallbackTitle,
}: {
  slug: string;
  fallbackTitle: string;
}) {
  const page = await prisma.cmsPage.findUnique({ where: { slug } });

  return (
    <div className="bg-[#FAF8F5] pt-28 sm:pt-32 pb-24 min-h-screen">
      <div className="border-b border-[#E5DFD5] bg-white py-12">
        <div className="mx-auto max-w-4xl px-6">
          <p className="eyebrow text-[#B69A60]">R &amp; K ATELIER Policy</p>
          <h1 className="heading-editorial mt-2 text-[#191511]">
            {page?.title || fallbackTitle}
          </h1>
          {page?.isDraft && (
            <p className="mt-4 inline-block border border-[#B69A60]/40 bg-[#F3F0E9] px-4 py-2 text-xs text-[#50382B]">
              Draft Policy Content — Pending final client review and legal approval.
              Editable via Admin Panel &rarr; Website CMS.
            </p>
          )}
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-6 pt-12">
        <article className="bg-white border border-[#E5DFD5] p-8 sm:p-12 text-sm sm:text-base leading-relaxed text-[#5C534A] whitespace-pre-line">
          {page?.content ||
            "Draft policy text pending client confirmation. Update this page in Admin Panel → Website CMS."}
        </article>
      </div>
    </div>
  );
}
