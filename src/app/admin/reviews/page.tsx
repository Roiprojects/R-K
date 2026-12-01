import React from "react";
import { prisma } from "@/lib/prisma";
import { AdminReviewModerationButtons } from "@/components/AdminActionControls";

export const dynamic = "force-dynamic";

export default async function AdminReviewsPage() {
  const reviews = await prisma.review.findMany({
    include: { product: { select: { name: true } } },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-8">
      <div>
        <p className="eyebrow text-[#B69A60]">11 · Moderation</p>
        <h1 className="heading-section mt-1">Client Reviews</h1>
      </div>

      <div className="bg-white border border-[#E5DFD5] divide-y divide-[#E5DFD5]">
        {reviews.length === 0 ? (
          <p className="p-8 text-sm text-[#5C534A]">No customer reviews submitted yet.</p>
        ) : (
          reviews.map((r) => (
            <div key={r.id} className="p-6 flex flex-col sm:flex-row justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs uppercase tracking-[0.18em] text-[#B69A60]">
                  {r.product.name} &middot; {r.rating}/5 Stars
                </p>
                <p className="font-display text-lg">{r.title}</p>
                <p className="text-xs text-[#5C534A]">{r.body}</p>
                <p className="text-[11px] text-[#A79B8B]">
                  By {r.authorName} &middot; Status:{" "}
                  <strong>{r.isApproved ? "Published" : "Pending Approval"}</strong>
                </p>
              </div>
              <div className="self-start">
                <AdminReviewModerationButtons id={r.id} isApproved={r.isApproved} />
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
