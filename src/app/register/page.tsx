"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BrandLogo } from "@/components/BrandLogo";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [marketingOptIn, setMarketingOptIn] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, password, marketingOptIn }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to create account.");
        setLoading(false);
        return;
      }
      router.push("/account");
      router.refresh();
    } catch {
      setError("Network error while creating account.");
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#FAF8F5] pt-32 pb-24 min-h-screen flex items-center justify-center px-6">
      <div className="w-full max-w-md bg-white border border-[#E5DFD5] p-8 sm:p-10 space-y-6">
        <div className="text-center space-y-2">
          <div className="flex justify-center mb-3">
            <BrandLogo variant="dark" size="md" showWordmark={false} />
          </div>
          <p className="eyebrow text-[#B69A60]">Private Membership</p>
          <h1 className="heading-section text-[#191511]">Create Account</h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5C534A] mb-1.5">
              Full Name
            </label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-[#E5DFD5] px-3.5 py-3 text-sm focus:border-[#B69A60] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5C534A] mb-1.5">
              Email Address
            </label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-[#E5DFD5] px-3.5 py-3 text-sm focus:border-[#B69A60] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5C534A] mb-1.5">
              Phone (Optional)
            </label>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full border border-[#E5DFD5] px-3.5 py-3 text-sm focus:border-[#B69A60] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5C534A] mb-1.5">
              Password (Min. 8 characters)
            </label>
            <input
              required
              minLength={8}
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-[#E5DFD5] px-3.5 py-3 text-sm focus:border-[#B69A60] focus:outline-none"
            />
          </div>

          <label className="flex items-start gap-2.5 text-xs text-[#5C534A] cursor-pointer">
            <input
              type="checkbox"
              checked={marketingOptIn}
              onChange={(e) => setMarketingOptIn(e.target.checked)}
              className="mt-0.5 accent-[#B69A60]"
            />
            <span>Receive private invitations to new collections and atelier edits.</span>
          </label>

          {error && <p className="text-xs text-red-700">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#0B0B0B] py-3.5 text-xs uppercase tracking-[0.24em] text-[#FAF8F5] hover:bg-[#302018] transition-colors disabled:opacity-50"
          >
            {loading ? "Creating Account..." : "Register"}
          </button>
        </form>

        <p className="text-center text-xs text-[#5C534A] border-t border-[#E5DFD5] pt-5">
          Already have an account?{" "}
          <Link href="/login" className="text-[#191511] font-medium underline underline-offset-4">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
