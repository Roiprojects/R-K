import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser, hashPassword, verifyPassword } from "@/lib/auth";

const profileSchema = z.object({
  name: z.string().min(2).max(80),
  phone: z.string().optional().nullable(),
  marketingOptIn: z.boolean().optional(),
  currentPassword: z.string().optional(),
  newPassword: z.string().min(8).optional(),
});

export async function PATCH(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorised" }, { status: 401 });

  try {
    const body = await req.json();
    const parsed = profileSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid profile details." },
        { status: 400 }
      );
    }

    const updateData: Record<string, unknown> = {
      name: parsed.data.name,
      phone: parsed.data.phone ?? null,
      marketingOptIn: Boolean(parsed.data.marketingOptIn),
    };

    if (parsed.data.newPassword) {
      if (!parsed.data.currentPassword) {
        return NextResponse.json(
          { error: "Current password is required to set a new password." },
          { status: 400 }
        );
      }
      const dbUser = await prisma.user.findUnique({ where: { id: user.id } });
      if (!dbUser) return NextResponse.json({ error: "Account not found" }, { status: 404 });

      const valid = await verifyPassword(parsed.data.currentPassword, dbUser.passwordHash);
      if (!valid) {
        return NextResponse.json({ error: "Current password is incorrect." }, { status: 400 });
      }
      updateData.passwordHash = await hashPassword(parsed.data.newPassword);
    }

    await prisma.user.update({ where: { id: user.id }, data: updateData });
    return NextResponse.json({ message: "Profile updated successfully." });
  } catch {
    return NextResponse.json({ error: "Unable to update profile." }, { status: 500 });
  }
}
