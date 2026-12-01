import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  const [categories, products] = await Promise.all([
    prisma.category.count(),
    prisma.product.count(),
  ]);
  return NextResponse.json({
    ok: true,
    mode: "standalone-no-database",
    categories,
    products,
  });
}
