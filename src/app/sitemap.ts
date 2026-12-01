import type { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  const [products, categories, collections] = await Promise.all([
    prisma.product.findMany({ where: { isActive: true }, select: { slug: true, updatedAt: true } }),
    prisma.category.findMany({ where: { isActive: true }, select: { fullPath: true, updatedAt: true } }),
    prisma.collection.findMany({ select: { slug: true, updatedAt: true } }),
  ]);

  const staticRoutes = [
    "",
    "/shop",
    "/shop/new-arrivals",
    "/shop/bestsellers",
    "/collections",
    "/about",
    "/craftsmanship",
    "/materials",
    "/journal",
    "/contact",
    "/help",
    "/faq",
    "/size-guide",
    "/track-order",
    "/shipping",
    "/returns",
    "/product-care",
    "/privacy-policy",
    "/terms-and-conditions",
    "/refund-policy",
    "/cookie-policy",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
  }));

  return [
    ...staticRoutes,
    ...categories.map((c) => ({
      url: `${base}/category/${c.fullPath}`,
      lastModified: c.updatedAt,
    })),
    ...collections.map((c) => ({
      url: `${base}/collections/${c.slug}`,
      lastModified: c.updatedAt,
    })),
    ...products.map((p) => ({
      url: `${base}/product/${p.slug}`,
      lastModified: p.updatedAt,
    })),
  ];
}
