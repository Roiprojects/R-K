import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const orderNumber = (req.nextUrl.searchParams.get("orderNumber") || "").trim().toUpperCase();
  const email = (req.nextUrl.searchParams.get("email") || "").trim().toLowerCase();

  if (!orderNumber || !email) {
    return NextResponse.json(
      { error: "Please provide both your Order Number and Email Address." },
      { status: 400 }
    );
  }

  const order = await prisma.order.findUnique({
    where: { orderNumber },
    include: {
      user: { select: { email: true } },
      items: true,
    },
  });

  if (!order) {
    return NextResponse.json({ error: "No order found matching these details." }, { status: 404 });
  }

  const matchesEmail =
    order.guestEmail?.toLowerCase() === email ||
    order.user?.email.toLowerCase() === email;

  if (!matchesEmail) {
    return NextResponse.json({ error: "No order found matching these details." }, { status: 404 });
  }

  return NextResponse.json({
    order: {
      orderNumber: order.orderNumber,
      status: order.status,
      paymentStatus: order.paymentStatus,
      trackingNumber: order.trackingNumber,
      shippingMethodName: order.shippingMethodName,
      totalCents: order.totalCents,
      createdAt: order.createdAt,
      shippingCity: order.shippingCity,
      shippingCountry: order.shippingCountry,
      items: order.items,
    },
  });
}
