"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X, ArrowRight } from "lucide-react";
import { useShopStore } from "@/store/useShopStore";
import { PriceDisplay } from "./PriceDisplay";

interface SearchResultItem {
  id: string;
  name: string;
  slug: string;
  priceCents: number;
  subtitle?: string | null;
  images: { url: string; alt: string }[];
  category: { name: string };
}

const SUGGESTED_QUERIES = [
  "Leather Jacket",
  "Handbag",
  "Wallet",
  "Boots",
  "Gold Hoop",
  "Cashmere Throw",
];

export function SearchModal() {
  const { isSearchOpen, closeSearch } = useShopStore();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResultItem[]>([]);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (!isSearchOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeSearch();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isSearchOpen, closeSearch]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(query.trim())}`);
        if (res.ok) {
          const data = await res.json();
          setResults(data.products || []);
        }
      } catch {
        // ignore transient search error
      } finally {
        setLoading(false);
      }
    }, 220);
    return () => clearTimeout(timer);
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    closeSearch();
    router.push(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeSearch}
            className="fixed inset-0 z-50 bg-[#0B0B0B]/60 backdrop-blur-xs"
          />
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Search R & K ATELIER"
            className="fixed top-0 left-0 right-0 z-50 bg-[#FAF8F5] text-[#191511] border-b border-[#E5DFD5] shadow-2xl"
          >
            <div className="mx-auto max-w-[1100px] px-6 py-8">
              <form onSubmit={handleSubmit} className="relative flex items-center gap-4 border-b border-[#191511]/25 pb-4">
                <Search className="h-5 w-5 text-[#B69A60] shrink-0" />
                <input
                  type="text"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search leather jackets, handbags, footwear, textiles..."
                  className="w-full bg-transparent font-display text-2xl sm:text-3xl text-[#191511] placeholder:text-[#A79B8B] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={closeSearch}
                  aria-label="Close search"
                  className="p-2 text-[#5C534A] hover:text-[#191511]"
                >
                  <X className="h-5 w-5" />
                </button>
              </form>

              {!query.trim() ? (
                <div className="mt-6">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#5C534A] mb-3">
                    Curated Suggestions
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {SUGGESTED_QUERIES.map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => setQuery(term)}
                        className="border border-[#E5DFD5] bg-white px-4 py-2 text-xs tracking-wide text-[#191511] hover:border-[#B69A60] transition-colors"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="mt-6">
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-[11px] uppercase tracking-[0.22em] text-[#5C534A]">
                      {loading ? "Searching Atelier..." : `${results.length} Results`}
                    </p>
                    <Link
                      href={`/search?q=${encodeURIComponent(query.trim())}`}
                      onClick={closeSearch}
                      className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#B69A60] hover:text-[#191511]"
                    >
                      View all results <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>

                  {results.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
                      {results.slice(0, 4).map((p) => (
                        <Link
                          key={p.id}
                          href={`/product/${p.slug}`}
                          onClick={closeSearch}
                          className="group flex sm:flex-col gap-3 bg-white p-2.5 border border-[#E5DFD5] hover:border-[#B69A60] transition-colors"
                        >
                          <div className="relative h-20 w-16 sm:h-40 sm:w-full shrink-0 overflow-hidden bg-[#F3F0E9]">
                            <Image
                              src={p.images[0]?.url || "/images/prod-handbag.jpg"}
                              alt={p.name}
                              fill
                              sizes="220px"
                              className="object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          </div>
                          <div>
                            <p className="text-[10px] uppercase tracking-[0.18em] text-[#5C534A]">
                              {p.category.name}
                            </p>
                            <p className="font-display text-base leading-snug mt-0.5 group-hover:text-[#B69A60] transition-colors">
                              {p.name}
                            </p>
                            <p className="text-xs font-medium mt-1">
                              <PriceDisplay cents={p.priceCents} />
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    !loading && (
                      <p className="text-sm text-[#5C534A] py-6">
                        No pieces matched &ldquo;{query}&rdquo;. Try browsing our five
                        departments or explore New Arrivals.
                      </p>
                    )
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
