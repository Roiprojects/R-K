import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function JournalArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await prisma.cmsPage.findUnique({ where: { slug } });
  if (!article || article.category !== "JOURNAL") notFound();

  return (
    <div className="bg-[#FAF8F5] pt-28 sm:pt-32 pb-24 min-h-screen">
      <article className="mx-auto max-w-3xl px-6">
        <Link href="/journal" className="text-xs uppercase tracking-[0.2em] text-[#B69A60]">
          &larr; Back to Journal
        </Link>
        <h1 className="heading-editorial mt-4 text-[#191511]">{article.title}</h1>
        <div className="mt-8 bg-white border border-[#E5DFD5] p-8 sm:p-12 text-base leading-relaxed text-[#5C534A] whitespace-pre-line">
          {article.content}
        </div>
      </article>
    </div>
  );
}
