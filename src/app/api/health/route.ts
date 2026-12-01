import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  const dbUrl = process.env.DATABASE_URL || "";
  const hasDatabaseUrl = dbUrl.length > 0;
  const dbProtocol = hasDatabaseUrl ? dbUrl.split(":")[0] : "none";
  const envHints = {
    DATABASE_URL: hasDatabaseUrl,
    POSTGRES_PRISMA_URL: Boolean(process.env.POSTGRES_PRISMA_URL),
    POSTGRES_URL: Boolean(process.env.POSTGRES_URL),
    AUTH_SECRET: Boolean(process.env.AUTH_SECRET),
  };

  try {
    const [categories, products] = await Promise.all([
      prisma.category.count(),
      prisma.product.count(),
    ]);
    return NextResponse.json({
      ok: true,
      dbProtocol,
      envHints,
      categories,
      products,
    });
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        dbProtocol,
        envHints,
        error: err instanceof Error ? err.message : String(err),
      },
      { status: 500 }
    );
  }
}
