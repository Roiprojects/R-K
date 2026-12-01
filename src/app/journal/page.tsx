import React from "react";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Editorial / Journal",
  description: "Stories of craft, materials, and seasonal collections from R & K ATELIER.",
};

export const dynamic = "force-dynamic";

export default async function JournalPage() {
  const articles = await prisma.cmsPage.findMany({
    where: { category: "JOURNAL" },
    orderBy: { updatedAt: "desc" },
  });

  return (
    <div className="bg-[#FAF8F5] pt-28 sm:pt-32 pb-24 min-h-screen">
      <div className="border-b border-[#E5DFD5] bg-white py-12">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-8">
          <p className="eyebrow text-[#B69A60]">Editorial</p>
          <h1 className="heading-editorial mt-2">The Atelier Journal</h1>
        </div>
      </div>

      <div className="mx-auto max-w-[1280px] px-6 sm:px-8 pt-14 grid grid-cols-1 md:grid-cols-2 gap-8">
        {articles.map((art) => (
          <Link
            key={art.id}
            href={`/journal/${art.slug}`}
            className="group bg-white border border-[#E5DFD5] p-8 hover:border-[#B69A60] transition-colors space-y-3"
          >
            <p className="eyebrow text-[#B69A60]">Journal Entry</p>
            <h2 className="font-display text-3xl text-[#191511] group-hover:text-[#B69A60] transition-colors">
              {art.title}
            </h2>
            {art.excerpt && <p className="text-sm text-[#5C534A]">{art.excerpt}</p>}
            <span className="inline-block pt-2 text-xs uppercase tracking-[0.2em] text-[#191511]">
              Read Article &rarr;
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
