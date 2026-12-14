"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShieldCheck, Lock } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@rkatelier.com");
  const [password, setPassword] = useState("Admin@RK2026!");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Invalid administrator credentials.");
        setLoading(false);
        return;
      }
      if (data.user?.role !== "ADMIN" && data.user?.role !== "SUPER_ADMIN") {
        setError("This account does not have Administrator access.");
        setLoading(false);
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch {
      setError("Network error while authenticating.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0B0B0B] text-[#FAF8F5] px-6 py-20">
      <div className="w-full max-w-md border border-[#D4BE8C]/35 bg-[#141312] p-8 sm:p-10 space-y-6 shadow-2xl">
        <div className="text-center space-y-3">
          <div className="flex justify-center">
            <BrandLogo variant="light" size="lg" layout="stacked" />
          </div>
          <div className="inline-flex items-center gap-2 border border-[#D4BE8C]/35 px-3 py-1 text-[10px] uppercase tracking-[0.24em] text-[#D4BE8C]">
            <ShieldCheck className="h-3.5 w-3.5" /> Backend Administration Portal
          </div>
          <h1 className="font-display text-3xl text-[#FAF8F5]">Admin Sign In</h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[11px] uppercase tracking-[0.2em] text-[#A79B8B] mb-1.5">
              Administrator Email
            </label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-[#D4BE8C]/30 bg-[#0B0B0B] px-3.5 py-3 text-sm text-[#FAF8F5] focus:border-[#D4BE8C] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-[0.2em] text-[#A79B8B] mb-1.5">
              Password
            </label>
            <input
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-[#D4BE8C]/30 bg-[#0B0B0B] px-3.5 py-3 text-sm text-[#FAF8F5] focus:border-[#D4BE8C] focus:outline-none"
            />
          </div>

          {error && <p className="text-xs text-red-400">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 bg-[#D4BE8C] py-3.5 text-xs uppercase tracking-[0.24em] font-semibold text-[#0B0B0B] hover:bg-[#FAF8F5] transition-colors disabled:opacity-50"
          >
            <Lock className="h-3.5 w-3.5" />
            {loading ? "Authenticating..." : "Enter Admin Backend"}
          </button>
        </form>

        <div className="border-t border-[#FAF8F5]/10 pt-5 text-xs text-[#A79B8B] space-y-2">
          <p className="uppercase tracking-[0.18em] text-[#D4BE8C] text-[10px]">
            Default Admin Credentials
          </p>
          <p className="font-mono text-[11px]">Email: admin@rkatelier.com</p>
          <p className="font-mono text-[11px]">Pass: Admin@RK2026!</p>
          <div className="pt-2">
            <Link href="/" className="text-[#D4BE8C] hover:underline">
              &larr; Return to Storefront
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
