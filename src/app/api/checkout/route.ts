import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { processPaymentIntent, PaymentOutcome } from "@/lib/payment";

const checkoutSchema = z.object({
  email: z.string().email("Valid email required"),
  shippingName: z.string().min(2),
  shippingPhone: z.string().min(5),
  shippingLine1: z.string().min(3),
  shippingLine2: z.string().optional(),
  shippingCity: z.string().min(2),
  shippingState: z.string().min(2),
  shippingPostal: z.string().min(3),
  shippingCountry: z.string().min(2),
  shippingMethodId: z.string().min(1),
  couponCode: z.string().optional().nullable(),
  sandboxOutcome: z.enum(["SUCCEEDED", "FAILED", "CANCELLED"]).optional(),
  items: z
    .array(
      z.object({
        variantId: z.string().min(1),
        quantity: z.number().int().min(1).max(20),
      })
    )
    .min(1, "Your shopping bag is empty"),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = checkoutSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid checkout information." },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const user = await getCurrentUser();

    // 1. Validate shipping method from DB
    const shippingMethod = await prisma.shippingMethod.findUnique({
      where: { id: data.shippingMethodId },
    });
    if (!shippingMethod || !shippingMethod.isActive) {
      return NextResponse.json({ error: "Selected shipping method is unavailable." }, { status: 400 });
    }

    // 2. Server-side lookup of all variants, prices, and stock (prevents client price manipulation)
    const variantIds = data.items.map((i) => i.variantId);
    const variants = await prisma.productVariant.findMany({
      where: { id: { in: variantIds } },
      include: {
        product: {
          include: { images: { orderBy: { sortOrder: "asc" }, take: 1 } },
        },
      },
    });

    const variantMap = new Map(variants.map((v) => [v.id, v]));
    let subtotalCents = 0;

    const lineItems: {
      productId: string;
      variantId: string;
      productName: string;
      variantLabel: string;
      sku: string;
      unitPriceCents: number;
      quantity: number;
      imageUrl: string;
    }[] = [];

    for (const reqItem of data.items) {
      const variant = variantMap.get(reqItem.variantId);
      if (!variant || !variant.product.isActive) {
        return NextResponse.json(
          { error: "One or more selected pieces are no longer available." },
          { status: 400 }
        );
      }
      if (variant.stock < reqItem.quantity) {
        return NextResponse.json(
          {
            error: `Insufficient stock for ${variant.product.name} (${variant.colorName} / ${variant.size}). Only ${variant.stock} remaining.`,
          },
          { status: 409 }
        );
      }

      const unitPriceCents = variant.priceCents ?? variant.product.priceCents;
      subtotalCents += unitPriceCents * reqItem.quantity;

      lineItems.push({
        productId: variant.productId,
        variantId: variant.id,
        productName: variant.product.name,
        variantLabel: `${variant.colorName} / ${variant.size}`,
        sku: variant.sku,
        unitPriceCents,
        quantity: reqItem.quantity,
        imageUrl: variant.product.images[0]?.url || "/images/prod-handbag.jpg",
      });
    }

    // 3. Server-side coupon calculation
    let discountCents = 0;
    let appliedCouponId: string | null = null;
    let appliedCouponCode: string | null = null;

    if (data.couponCode) {
      const normalized = data.couponCode.trim().toUpperCase();
      const coupon = await prisma.coupon.findUnique({ where: { code: normalized } });
      if (
        coupon &&
        coupon.isActive &&
        (!coupon.expiresAt || coupon.expiresAt >= new Date()) &&
        (coupon.maxUses === null || coupon.usedCount < coupon.maxUses) &&
        subtotalCents >= coupon.minOrderCents
      ) {
        discountCents =
          coupon.discountType === "PERCENT"
            ? Math.round((subtotalCents * coupon.discountValue) / 100)
            : Math.min(coupon.discountValue, subtotalCents);
        appliedCouponId = coupon.id;
        appliedCouponCode = coupon.code;
      }
    }

    // 4. Server-side shipping calculation
    const shippingCents =
      shippingMethod.freeOverCents !== null && subtotalCents >= shippingMethod.freeOverCents
        ? 0
        : shippingMethod.rateCents;

    const totalCents = Math.max(0, subtotalCents - discountCents + shippingCents);
    const orderNumber = `RK-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;

    // 5. Process Payment via configurable adapter (defaults to explicit sandbox mode)
    const paymentResult = await processPaymentIntent({
      amountCents: totalCents,
      currency: process.env.NEXT_PUBLIC_CURRENCY || "USD",
      orderNumber,
      sandboxOutcome: (data.sandboxOutcome as PaymentOutcome) || "SUCCEEDED",
    });

    if (paymentResult.status !== "SUCCEEDED") {
      // Record failed/cancelled order attempt without decrementing stock
      const failedOrder = await prisma.order.create({
        data: {
          orderNumber,
          userId: user?.id ?? null,
          guestEmail: user ? null : data.email.toLowerCase(),
          status: "CANCELLED",
          paymentStatus: paymentResult.status,
          paymentProvider: paymentResult.provider,
          paymentIntentId: paymentResult.providerRef,
          subtotalCents,
          discountCents,
          shippingCents,
          totalCents,
          couponCode: appliedCouponCode,
          shippingMethodName: shippingMethod.name,
          shippingName: data.shippingName,
          shippingPhone: data.shippingPhone,
          shippingLine1: data.shippingLine1,
          shippingLine2: data.shippingLine2 || null,
          shippingCity: data.shippingCity,
          shippingState: data.shippingState,
          shippingPostal: data.shippingPostal,
          shippingCountry: data.shippingCountry,
          items: { create: lineItems },
          payments: {
            create: {
              provider: paymentResult.provider,
              providerRef: paymentResult.providerRef,
              amountCents: totalCents,
              status: paymentResult.status,
            },
          },
        },
      });

      return NextResponse.json(
        {
          error: paymentResult.message,
          paymentStatus: paymentResult.status,
          orderId: failedOrder.id,
          orderNumber: failedOrder.orderNumber,
        },
        { status: 402 }
      );
    }

    // 6. Transactional inventory decrement + order creation
    const createdOrder = await prisma.$transaction(async (tx) => {
      for (const item of lineItems) {
        const updated = await tx.productVariant.updateMany({
          where: { id: item.variantId, stock: { gte: item.quantity } },
          data: { stock: { decrement: item.quantity } },
        });
        if (updated.count === 0) {
          throw new Error(`Stock exhausted for ${item.productName}`);
        }
      }

      if (appliedCouponId) {
        await tx.coupon.update({
          where: { id: appliedCouponId },
          data: { usedCount: { increment: 1 } },
        });
      }

      return tx.order.create({
        data: {
          orderNumber,
          userId: user?.id ?? null,
          guestEmail: user ? null : data.email.toLowerCase(),
          status: "NEW",
          paymentStatus: "PAID",
          paymentProvider: paymentResult.provider,
          paymentIntentId: paymentResult.providerRef,
          subtotalCents,
          discountCents,
          shippingCents,
          totalCents,
          couponCode: appliedCouponCode,
          shippingMethodName: shippingMethod.name,
          trackingNumber: `RK-TRK-${Math.floor(100000 + Math.random() * 900000)}`,
          shippingName: data.shippingName,
          shippingPhone: data.shippingPhone,
          shippingLine1: data.shippingLine1,
          shippingLine2: data.shippingLine2 || null,
          shippingCity: data.shippingCity,
          shippingState: data.shippingState,
          shippingPostal: data.shippingPostal,
          shippingCountry: data.shippingCountry,
          items: { create: lineItems },
          payments: {
            create: {
              provider: paymentResult.provider,
              providerRef: paymentResult.providerRef,
              amountCents: totalCents,
              status: "SUCCEEDED",
            },
          },
        },
      });
    });

    return NextResponse.json(
      {
        orderId: createdOrder.id,
        orderNumber: createdOrder.orderNumber,
        isSandbox: paymentResult.isSandbox,
        message: paymentResult.message,
      },
      { status: 201 }
    );
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Checkout failed.";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
