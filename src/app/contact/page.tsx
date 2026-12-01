"use client";

import React, { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "Client Concierge Enquiry",
    message: "",
  });
  const [status, setStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);
    setError(null);
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Unable to submit enquiry.");
    } else {
      setStatus(data.message);
      setForm({ name: "", email: "", phone: "", subject: "Client Concierge Enquiry", message: "" });
    }
  };

  return (
    <div className="bg-[#FAF8F5] pt-28 sm:pt-32 pb-24 min-h-screen">
      <div className="border-b border-[#E5DFD5] bg-white py-12">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-8">
          <p className="eyebrow text-[#B69A60]">Client Care</p>
          <h1 className="heading-editorial mt-2">Contact R &amp; K ATELIER</h1>
        </div>
      </div>

      <div className="mx-auto max-w-[1280px] px-6 sm:px-8 pt-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-[#E5DFD5] p-8 space-y-4">
            <h2 className="font-display text-2xl">Private Concierge</h2>
            <p className="text-sm text-[#5C534A] leading-relaxed">
              For styling advice, sizing guidance, order assistance, or bespoke enquiries,
              reach our concierge team below.
            </p>
            <div className="space-y-2 text-sm pt-2">
              <p>
                <span className="text-[11px] uppercase tracking-[0.18em] text-[#B69A60] block">
                  Email (Configurable)
                </span>
                {process.env.NEXT_PUBLIC_CONTACT_EMAIL || "concierge@rkatelier.example"}
              </p>
              <p>
                <span className="text-[11px] uppercase tracking-[0.18em] text-[#B69A60] block">
                  Telephone (Configurable)
                </span>
                {process.env.NEXT_PUBLIC_CONTACT_PHONE || "+1 (000) 000-0000"}
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-[#E5DFD5] p-8">
          <h2 className="font-display text-2xl mb-6">Send a Message</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                required
                placeholder="Full Name *"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="border border-[#E5DFD5] px-3.5 py-3 text-sm"
              />
              <input
                required
                type="email"
                placeholder="Email Address *"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="border border-[#E5DFD5] px-3.5 py-3 text-sm"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                placeholder="Phone (Optional)"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="border border-[#E5DFD5] px-3.5 py-3 text-sm"
              />
              <input
                required
                placeholder="Subject *"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className="border border-[#E5DFD5] px-3.5 py-3 text-sm"
              />
            </div>
            <textarea
              required
              rows={5}
              placeholder="How may we assist you? *"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full border border-[#E5DFD5] px-3.5 py-3 text-sm"
            />
            {status && <p className="text-xs text-[#50382B]">{status}</p>}
            {error && <p className="text-xs text-red-700">{error}</p>}
            <button
              type="submit"
              className="bg-[#0B0B0B] px-8 py-3.5 text-xs uppercase tracking-[0.22em] text-[#FAF8F5] hover:bg-[#302018]"
            >
              Send Enquiry
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
