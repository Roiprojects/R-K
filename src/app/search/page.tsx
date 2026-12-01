import React from "react";
import { CatalogShell } from "@/components/CatalogShell";
import { queryCatalogue } from "@/app/shop/page";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Search",
  description: "Search R & K ATELIER pieces across all five luxury departments.",
};

export const dynamic = "force-dynamic";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const q = typeof params.q === "string" ? params.q.trim() : "";

  const extraWhere = q
    ? {
        OR: [
          { name: { contains: q } },
          { subtitle: { contains: q } },
          { description: { contains: q } },
          { sku: { contains: q } },
        ],
      }
    : {};

  const data = await queryCatalogue(params, extraWhere);

  return (
    <CatalogShell
      title={q ? `Search Results for “${q}”` : "Search Catalogue"}
      eyebrow="Atelier Search"
      description={
        q
          ? `Showing curated pieces matching “${q}”.`
          : "Browse or filter across all R & K ATELIER creations."
      }
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Search" }]}
      {...data}
    />
  );
}
