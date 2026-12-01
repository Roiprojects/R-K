import React from "react";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { CheckoutClient } from "@/components/CheckoutClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Checkout",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function CheckoutPage() {
  const [shippingMethods, user] = await Promise.all([
    prisma.shippingMethod.findMany({
      where: { isActive: true },
      orderBy: { rateCents: "asc" },
    }),
    getCurrentUser(),
  ]);

  const savedAddresses = user
    ? await prisma.address.findMany({
        where: { userId: user.id },
        orderBy: { isDefault: "desc" },
      })
    : [];

  return (
    <CheckoutClient
      shippingMethods={shippingMethods}
      user={user}
      savedAddresses={savedAddresses}
    />
  );
}
