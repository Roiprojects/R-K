import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

const returnSchema = z.object({
  orderId: z.string().min(1),
  reason: z.string().min(3).max(200),
  details: z.string().max(1000).optional(),
});

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorised" }, { status: 401 });

  const body = await req.json();
  const parsed = returnSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Please provide a valid reason." }, { status: 400 });
  }

  // Verify order ownership
  const order = await prisma.order.findFirst({
    where: { id: parsed.data.orderId, userId: user.id },
  });
  if (!order) {
    return NextResponse.json({ error: "Order not found." }, { status: 404 });
  }

  const created = await prisma.returnRequest.create({
    data: {
      orderId: order.id,
      userId: user.id,
      reason: parsed.data.reason,
      details: parsed.data.details || null,
      status: "REQUESTED",
    },
  });

  return NextResponse.json({ returnRequest: created }, { status: 201 });
}
