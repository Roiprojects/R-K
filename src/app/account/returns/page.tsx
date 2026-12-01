import React from "react";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function AccountReturnsPage() {
  const user = await getCurrentUser();
  if (!user) return null;

  const returns = await prisma.returnRequest.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    include: { order: { select: { orderNumber: true } } },
  });

  return (
    <div className="bg-white border border-[#E5DFD5] p-6 sm:p-8">
      <h2 className="font-display text-2xl border-b border-[#E5DFD5] pb-4 mb-6">
        Returns &amp; Cancellation Requests
      </h2>
      {returns.length === 0 ? (
        <p className="text-sm text-[#5C534A]">
          You have no active return requests. To request a return or cancellation, open an
          order from My Orders.
        </p>
      ) : (
        <div className="divide-y divide-[#E5DFD5]">
          {returns.map((r) => (
            <div key={r.id} className="py-4 flex justify-between gap-4 text-sm">
              <div>
                <p className="font-medium">Order {r.order.orderNumber}</p>
                <p className="text-xs text-[#5C534A] mt-0.5">{r.reason}</p>
                {r.details && <p className="text-xs text-[#A79B8B] mt-1">{r.details}</p>}
              </div>
              <span className="self-start bg-[#F3F0E9] px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[#50382B]">
                {r.status}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
