"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { EditorialReveal } from "./MotionPrimitives";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(true);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    if (!consent) {
      setStatus("error");
      setMessage("Please confirm consent to receive R & K ATELIER communications.");
      return;
    }

    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), consentGiven: consent }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setMessage(data.error || "Unable to complete subscription.");
      } else {
        setStatus("success");
        setMessage(data.message || "Welcome to the world of R & K ATELIER.");
        setEmail("");
      }
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again shortly.");
    }
  };

  return (
    <section
      id="newsletter"
      className="relative overflow-hidden bg-[#0B0B0B] py-24 sm:py-28 text-[#FAF8F5]"
    >
      <Image
        src="/images/leather-texture.jpg"
        alt="Full-grain dark espresso leather background"
        fill
        sizes="100vw"
        className="object-cover opacity-40"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B0B0B]/70 via-[#0B0B0B]/55 to-[#0B0B0B]/85" />

      <div className="relative mx-auto max-w-2xl px-6 text-center">
        <EditorialReveal>
          <p className="eyebrow text-[#D4BE8C]">Stay Connected</p>
          <h2 className="heading-editorial mt-3 text-[#FAF8F5]">
            Enter the World of R &amp; K.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#FAF8F5]/75">
            Be the first to discover seasonal collections, private atelier previews, and
            stories of craft.
          </p>

          <form onSubmit={handleSubmit} className="mt-9">
            <div className="flex flex-col sm:flex-row border border-[#D4BE8C]/40 bg-[#0B0B0B]/75 backdrop-blur-xs">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 bg-transparent px-5 py-4 text-sm text-[#FAF8F5] placeholder:text-[#A79B8B] focus:outline-none"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="inline-flex items-center justify-center gap-2 bg-[#D4BE8C] px-8 py-4 text-[11px] uppercase tracking-[0.22em] font-semibold text-[#0B0B0B] hover:bg-[#FAF8F5] transition-colors disabled:opacity-60"
              >
                {status === "loading" ? "Subscribing..." : "Subscribe"}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <label className="mt-4 inline-flex items-center gap-2.5 text-xs text-[#A79B8B] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="accent-[#B69A60]"
              />
              <span>
                I consent to receive curated updates from R &amp; K ATELIER in accordance
                with the Privacy Policy.
              </span>
            </label>

            {status === "success" && (
              <p className="mt-4 inline-flex items-center gap-2 text-xs tracking-wide text-[#D4BE8C]">
                <Check className="h-4 w-4" /> {message}
              </p>
            )}
            {status === "error" && (
              <p className="mt-4 text-xs tracking-wide text-amber-300">{message}</p>
            )}
          </form>
        </EditorialReveal>
      </div>
    </section>
  );
}
