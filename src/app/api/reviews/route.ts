import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

const reviewSchema = z.object({
  productId: z.string().min(1),
  authorName: z.string().min(2).max(80),
  rating: z.number().int().min(1).max(5),
  title: z.string().min(2).max(120),
  body: z.string().min(5).max(1500),
});

export async function POST(req: NextRequest) {
  try {
    const json = await req.json();
    const parsed = reviewSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please complete all review fields accurately." },
        { status: 400 }
      );
    }

    const user = await getCurrentUser();
    const review = await prisma.review.create({
      data: {
        productId: parsed.data.productId,
        userId: user?.id ?? null,
        authorName: parsed.data.authorName,
        rating: parsed.data.rating,
        title: parsed.data.title,
        body: parsed.data.body,
        isApproved: false, // Moderated in Admin Panel
        isVerified: Boolean(user),
      },
    });

    return NextResponse.json({ id: review.id, status: "pending_moderation" }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Unable to save review." }, { status: 500 });
  }
}
