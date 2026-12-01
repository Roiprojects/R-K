import React from "react";
import { CatalogShell } from "@/components/CatalogShell";
import { queryCatalogue } from "../page";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bestsellers",
  description: "Most coveted pieces at R & K ATELIER.",
};

export const dynamic = "force-dynamic";

export default async function BestsellersPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const data = await queryCatalogue(params, { isBestseller: true });

  return (
    <CatalogShell
      title="Bestsellers"
      eyebrow="Most Coveted"
      description="Signature R & K ATELIER pieces beloved for enduring proportion and craft."
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Shop", href: "/shop" },
        { label: "Bestsellers" },
      ]}
      {...data}
    />
  );
}
