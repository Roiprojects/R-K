"use client";

import React, { useState, useEffect } from "react";

export default function AccountProfilePage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [marketingOptIn, setMarketingOptIn] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/auth/logout")
      .then((r) => r.json())
      .then((data) => {
        if (data.user) {
          setName(data.user.name || "");
          setEmail(data.user.email || "");
          setPhone(data.user.phone || "");
          setMarketingOptIn(Boolean(data.user.marketingOptIn));
        }
      });
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    setError(null);
    const payload: Record<string, unknown> = { name, phone, marketingOptIn };
    if (newPassword) {
      payload.currentPassword = currentPassword;
      payload.newPassword = newPassword;
    }
    const res = await fetch("/api/account/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Failed to update profile.");
    } else {
      setMessage(data.message);
      setCurrentPassword("");
      setNewPassword("");
    }
  };

  return (
    <div className="bg-white border border-[#E5DFD5] p-6 sm:p-8 space-y-6">
      <h2 className="font-display text-2xl border-b border-[#E5DFD5] pb-4">
        Personal Information &amp; Preferences
      </h2>

      <form onSubmit={handleSave} className="space-y-5 max-w-xl">
        <div>
          <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5C534A] mb-1.5">
            Full Name
          </label>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-[#E5DFD5] px-3.5 py-2.5 text-sm"
          />
        </div>

        <div>
          <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5C534A] mb-1.5">
            Email Address
          </label>
          <input
            disabled
            value={email}
            className="w-full border border-[#E5DFD5] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#5C534A]"
          />
        </div>

        <div>
          <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5C534A] mb-1.5">
            Phone Number
          </label>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full border border-[#E5DFD5] px-3.5 py-2.5 text-sm"
          />
        </div>

        <label className="flex items-center gap-2.5 text-sm text-[#5C534A] cursor-pointer">
          <input
            type="checkbox"
            checked={marketingOptIn}
            onChange={(e) => setMarketingOptIn(e.target.checked)}
            className="accent-[#B69A60]"
          />
          <span>Receive R &amp; K ATELIER collection previews and private invitations</span>
        </label>

        <div className="border-t border-[#E5DFD5] pt-5 space-y-4">
          <h3 className="text-xs uppercase tracking-[0.2em] text-[#B69A60]">
            Change Password (Optional)
          </h3>
          <input
            type="password"
            placeholder="Current Password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            className="w-full border border-[#E5DFD5] px-3.5 py-2.5 text-sm"
          />
          <input
            type="password"
            placeholder="New Password (min. 8 characters)"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="w-full border border-[#E5DFD5] px-3.5 py-2.5 text-sm"
          />
        </div>

        {message && <p className="text-xs text-[#50382B]">{message}</p>}
        {error && <p className="text-xs text-red-700">{error}</p>}

        <button
          type="submit"
          className="bg-[#0B0B0B] px-7 py-3.5 text-xs uppercase tracking-[0.22em] text-[#FAF8F5] hover:bg-[#302018]"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
}
