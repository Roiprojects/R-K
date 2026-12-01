import React from "react";
import { CatalogShell } from "@/components/CatalogShell";
import { queryCatalogue } from "../page";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "New Arrivals",
  description: "Discover the latest arrivals at R & K ATELIER.",
};

export const dynamic = "force-dynamic";

export default async function NewArrivalsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const data = await queryCatalogue(params, { isNewArrival: true });

  return (
    <CatalogShell
      title="New Arrivals"
      eyebrow="Latest from the Atelier"
      description="Newly introduced leather goods, tailored outerwear, footwear, and fine textiles."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Shop", href: "/shop" },
        { label: "New Arrivals" },
      ]}
      {...data}
    />
  );
}
