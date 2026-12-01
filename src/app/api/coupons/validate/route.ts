import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const { code, subtotalCents } = await req.json();
    const normalized = String(code || "").trim().toUpperCase();
    if (!normalized) {
      return NextResponse.json({ error: "Enter a coupon code." }, { status: 400 });
    }

    const coupon = await prisma.coupon.findUnique({ where: { code: normalized } });
    if (!coupon || !coupon.isActive) {
      return NextResponse.json({ error: "This privilege code is invalid or inactive." }, { status: 404 });
    }
    if (coupon.expiresAt && coupon.expiresAt < new Date()) {
      return NextResponse.json({ error: "This privilege code has expired." }, { status: 400 });
    }
    if (coupon.maxUses !== null && coupon.usedCount >= coupon.maxUses) {
      return NextResponse.json({ error: "This privilege code has reached its redemption limit." }, { status: 400 });
    }
    if (Number(subtotalCents || 0) < coupon.minOrderCents) {
      return NextResponse.json(
        {
          error: `Minimum order of $${(coupon.minOrderCents / 100).toFixed(0)} required for ${coupon.code}.`,
        },
        { status: 400 }
      );
    }

    const discountCents =
      coupon.discountType === "PERCENT"
        ? Math.round((Number(subtotalCents || 0) * coupon.discountValue) / 100)
        : Math.min(coupon.discountValue, Number(subtotalCents || 0));

    return NextResponse.json({
      code: coupon.code,
      description: coupon.description,
      discountCents,
    });
  } catch {
    return NextResponse.json({ error: "Unable to validate coupon." }, { status: 500 });
  }
}
