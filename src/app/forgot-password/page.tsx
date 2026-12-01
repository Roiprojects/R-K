"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-[#FAF8F5] pt-32 pb-24 min-h-screen flex items-center justify-center px-6">
      <div className="w-full max-w-md bg-white border border-[#E5DFD5] p-8 sm:p-10 space-y-6">
        <div className="text-center space-y-2">
          <p className="eyebrow text-[#B69A60]">Account Recovery</p>
          <h1 className="heading-section text-[#191511]">Reset Password</h1>
          <p className="text-xs text-[#5C534A]">
            Enter the email associated with your R &amp; K ATELIER account.
          </p>
        </div>

        {submitted ? (
          <div className="bg-[#FAF8F5] border border-[#E5DFD5] p-5 text-sm text-[#5C534A] space-y-3">
            <p>
              If an account exists for <strong>{email}</strong>, password recovery
              instructions will be dispatched once your transactional email provider is
              configured in production.
            </p>
            <Link
              href="/login"
              className="inline-block text-xs uppercase tracking-[0.2em] text-[#B69A60] underline underline-offset-4"
            >
              Return to Sign In
            </Link>
          </div>
        ) : (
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
            <button
              type="submit"
              className="w-full bg-[#0B0B0B] py-3.5 text-xs uppercase tracking-[0.24em] text-[#FAF8F5] hover:bg-[#302018]"
            >
              Request Reset Link
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
