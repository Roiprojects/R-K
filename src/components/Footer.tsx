"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUp } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { FOOTER_COLUMNS } from "@/lib/navigation";

export function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#0B0B0B] text-[#FAF8F5] border-t border-[#D4BE8C]/20">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12 pt-16 pb-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 pb-14 border-b border-[#FAF8F5]/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5 pr-4">
            <Link href="/" aria-label="R & K ATELIER Home">
              <BrandLogo variant="light" size="lg" />
            </Link>
            <p className="text-sm leading-relaxed text-[#A79B8B] max-w-xs">
              Luxury fashion, leather goods, footwear, textiles and fashion accessories —
              crafted with quiet precision and enduring refinement.
            </p>
            <div className="flex items-center gap-4 pt-2 text-[11px] uppercase tracking-[0.2em] text-[#D4BE8C]">
              <Link href="/#newsletter" className="hover:text-[#FAF8F5] transition-colors">
                Newsletter
              </Link>
              <span className="text-[#FAF8F5]/20">|</span>
              <Link href="/contact" className="hover:text-[#FAF8F5] transition-colors">
                Private Concierge
              </Link>
            </div>
          </div>

          {/* 4 Sitemap Columns */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            <div>
              <h3 className="text-[11px] uppercase tracking-[0.24em] text-[#D4BE8C] mb-5 font-medium">
                Shop
              </h3>
              <ul className="space-y-2.5">
                {FOOTER_COLUMNS.shop.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-[#FAF8F5]/75 hover:text-[#D4BE8C] transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] uppercase tracking-[0.24em] text-[#D4BE8C] mb-5 font-medium">
                Customer Care
              </h3>
              <ul className="space-y-2.5">
                {FOOTER_COLUMNS.customerCare.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-[#FAF8F5]/75 hover:text-[#D4BE8C] transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] uppercase tracking-[0.24em] text-[#D4BE8C] mb-5 font-medium">
                About R &amp; K ATELIER
              </h3>
              <ul className="space-y-2.5">
                {FOOTER_COLUMNS.about.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-[#FAF8F5]/75 hover:text-[#D4BE8C] transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] uppercase tracking-[0.24em] text-[#D4BE8C] mb-5 font-medium">
                Legal &amp; Connect
              </h3>
              <ul className="space-y-2.5">
                {FOOTER_COLUMNS.legal.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-[#FAF8F5]/75 hover:text-[#D4BE8C] transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <span className="text-sm text-[#A79B8B]" title="Configurable in environment">
                    Instagram (Configurable)
                  </span>
                </li>
                <li>
                  <span className="text-sm text-[#A79B8B]" title="Configurable in environment">
                    Facebook (Configurable)
                  </span>
                </li>
                <li>
                  <Link
                    href="/#newsletter"
                    className="text-sm text-[#FAF8F5]/75 hover:text-[#D4BE8C] transition-colors"
                  >
                    Newsletter
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A79B8B]">
          <p>&copy; {year} R &amp; K ATELIER. All Rights Reserved.</p>

          <div className="flex flex-wrap items-center gap-4">
            <Link href="/privacy-policy" className="hover:text-[#D4BE8C] transition-colors">
              Privacy
            </Link>
            <span className="text-[#FAF8F5]/20">|</span>
            <Link href="/terms-and-conditions" className="hover:text-[#D4BE8C] transition-colors">
              Terms
            </Link>
            <span className="text-[#FAF8F5]/20">|</span>
            <Link href="/shipping" className="hover:text-[#D4BE8C] transition-colors">
              Shipping
            </Link>
            <span className="text-[#FAF8F5]/20">|</span>
            <Link href="/returns" className="hover:text-[#D4BE8C] transition-colors">
              Returns
            </Link>
            <span className="text-[#FAF8F5]/20">|</span>
            <Link href="/admin" className="hover:text-[#D4BE8C] transition-colors">
              Atelier Admin
            </Link>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4BE8C]/40 text-[#D4BE8C] hover:border-[#D4BE8C] hover:bg-[#D4BE8C]/10 transition-all"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
