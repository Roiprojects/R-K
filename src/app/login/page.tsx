"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BrandLogo } from "@/components/BrandLogo";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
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
        setError(data.error || "Sign-in failed.");
        setLoading(false);
        return;
      }
      if (data.user?.role === "ADMIN" || data.user?.role === "SUPER_ADMIN") {
        router.push("/admin");
      } else {
        router.push("/account");
      }
      router.refresh();
    } catch {
      setError("Network error while signing in.");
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
          <p className="eyebrow text-[#B69A60]">Client Access</p>
          <h1 className="heading-section text-[#191511]">Sign In</h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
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
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5C534A]">
                Password
              </label>
              <Link
                href="/forgot-password"
                className="text-xs text-[#B69A60] hover:text-[#191511]"
              >
                Forgot password?
              </Link>
            </div>
            <input
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-[#E5DFD5] px-3.5 py-3 text-sm focus:border-[#B69A60] focus:outline-none"
            />
          </div>

          {error && <p className="text-xs text-red-700">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#0B0B0B] py-3.5 text-xs uppercase tracking-[0.24em] text-[#FAF8F5] hover:bg-[#302018] transition-colors disabled:opacity-50"
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        <div className="border-t border-[#E5DFD5] pt-5 text-center space-y-3">
          <p className="text-xs text-[#5C534A]">
            New to R &amp; K ATELIER?{" "}
            <Link href="/register" className="text-[#191511] font-medium underline underline-offset-4">
              Create an Account
            </Link>
          </p>
          <div className="bg-[#FAF8F5] border border-[#E5DFD5] p-3 text-[11px] text-[#5C534A] text-left space-y-1">
            <p className="uppercase tracking-[0.16em] text-[#B69A60] font-medium">
              Development Demo Credentials
            </p>
            <p>Client: client@rkatelier.com / Client@RK2026!</p>
            <p>Admin: admin@rkatelier.com / Admin@RK2026!</p>
          </div>
        </div>
      </div>
    </div>
  );
}
