"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

export function ReturnRequestForm({ orderId }: { orderId: string }) {
  const router = useRouter();
  const [reason, setReason] = useState("Size / Fit exchange");
  const [details, setDetails] = useState("");
  const [status, setStatus] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("Submitting...");
    const res = await fetch("/api/account/returns", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orderId, reason, details }),
    });
    if (res.ok) {
      setStatus("Request submitted to R & K ATELIER Concierge.");
      router.refresh();
    } else {
      setStatus("Unable to submit request.");
    }
  };

  return (
    <form onSubmit={submit} className="space-y-3 max-w-lg mt-3">
      <select
        value={reason}
        onChange={(e) => setReason(e.target.value)}
        className="w-full border border-[#E5DFD5] px-3.5 py-2.5 text-sm"
      >
        <option>Size / Fit exchange</option>
        <option>Order cancellation prior to dispatch</option>
        <option>Piece did not match expectation</option>
        <option>Damaged in transit</option>
      </select>
      <textarea
        rows={2}
        placeholder="Additional details (optional)"
        value={details}
        onChange={(e) => setDetails(e.target.value)}
        className="w-full border border-[#E5DFD5] px-3.5 py-2.5 text-sm"
      />
      <button
        type="submit"
        className="border border-[#191511] px-5 py-2.5 text-xs uppercase tracking-[0.2em] hover:bg-[#0B0B0B] hover:text-[#FAF8F5]"
      >
        Submit Return / Cancellation Request
      </button>
      {status && <p className="text-xs text-[#50382B]">{status}</p>}
    </form>
  );
}
