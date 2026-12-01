import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  email: z.string().email("Please enter a valid email address."),
  consentGiven: z.boolean().refine((v) => v === true, "Consent is required."),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid email address." },
        { status: 400 }
      );
    }

    await prisma.newsletterSubscriber.upsert({
      where: { email: parsed.data.email.toLowerCase() },
      update: { consentGiven: true },
      create: {
        email: parsed.data.email.toLowerCase(),
        consentGiven: true,
      },
    });

    return NextResponse.json({
      message: "Thank you for joining the World of R & K ATELIER.",
    });
  } catch {
    return NextResponse.json({ error: "Unable to subscribe right now." }, { status: 500 });
  }
}
