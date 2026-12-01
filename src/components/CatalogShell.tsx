"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { SlidersHorizontal, X, ChevronRight } from "lucide-react";
import { ProductCard, ProductCardData } from "./ProductCard";
import { cn } from "@/lib/currency";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface SubcategoryLink {
  name: string;
  href: string;
  active?: boolean;
}

interface CatalogShellProps {
  title: string;
  eyebrow?: string;
  description?: string;
  breadcrumbs: BreadcrumbItem[];
  subcategories?: SubcategoryLink[];
  products: ProductCardData[];
  availableColors: string[];
  availableSizes: string[];
  totalCount: number;
  currentPage: number;
  totalPages: number;
}

export function CatalogShell({
  title,
  eyebrow = "R & K ATELIER",
  description,
  breadcrumbs,
  subcategories = [],
  products,
  availableColors,
  availableSizes,
  totalCount,
  currentPage,
  totalPages,
}: CatalogShellProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const activeColor = searchParams.get("color") || "";
  const activeSize = searchParams.get("size") || "";
  const activeSort = searchParams.get("sort") || "featured";
  const activePrice = searchParams.get("price") || "";
  const inStockOnly = searchParams.get("inStock") === "1";

  const hasFilters = Boolean(activeColor || activeSize || activePrice || inStockOnly);

  const updateParam = (key: string, value: string | null) => {
    const params = new URLSearchParams(searchParams.toString());
    if (!value) {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    params.delete("page");
    const qs = params.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname);
  };

  const clearAllFilters = () => {
    const params = new URLSearchParams();
    const q = searchParams.get("q");
    if (q) params.set("q", q);
    const qs = params.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname);
  };

  const goToPage = (p: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(p));
    router.push(`${pathname}?${params.toString()}`);
  };

  const FilterControls = () => (
    <div className="space-y-7">
      {/* Availability */}
      <div>
        <h3 className="text-[11px] uppercase tracking-[0.22em] font-semibold text-[#191511] mb-3">
          Availability
        </h3>
        <label className="inline-flex items-center gap-2.5 text-sm text-[#5C534A] cursor-pointer">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => updateParam("inStock", e.target.checked ? "1" : null)}
            className="accent-[#B69A60]"
          />
          <span>In stock only</span>
        </label>
      </div>

      {/* Price */}
      <div>
        <h3 className="text-[11px] uppercase tracking-[0.22em] font-semibold text-[#191511] mb-3">
          Price Range
        </h3>
        <div className="space-y-2 text-sm">
          {[
            { label: "All Prices", val: "" },
            { label: "Under $250", val: "0-25000" },
            { label: "$250 – $600", val: "25000-60000" },
            { label: "$600 – $1,000", val: "60000-100000" },
            { label: "Over $1,000", val: "100000-9999999" },
          ].map((opt) => (
            <button
              key={opt.label}
              type="button"
              onClick={() => updateParam("price", opt.val || null)}
              className={cn(
                "block text-left transition-colors",
                activePrice === opt.val
                  ? "text-[#191511] font-medium underline underline-offset-4 decoration-[#B69A60]"
                  : "text-[#5C534A] hover:text-[#191511]"
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Colour */}
      {availableColors.length > 0 && (
        <div>
          <h3 className="text-[11px] uppercase tracking-[0.22em] font-semibold text-[#191511] mb-3">
            Colour
          </h3>
          <div className="flex flex-wrap gap-2">
            {availableColors.map((c) => {
              const selected = activeColor === c;
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => updateParam("color", selected ? null : c)}
                  className={cn(
                    "border px-3 py-1.5 text-xs transition-colors",
                    selected
                      ? "border-[#0B0B0B] bg-[#0B0B0B] text-[#FAF8F5]"
                      : "border-[#E5DFD5] bg-white text-[#5C534A] hover:border-[#B69A60]"
                  )}
                >
                  {c}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Size */}
      {availableSizes.length > 0 && (
        <div>
          <h3 className="text-[11px] uppercase tracking-[0.22em] font-semibold text-[#191511] mb-3">
            Size / Dimension
          </h3>
          <div className="flex flex-wrap gap-2">
            {availableSizes.map((s) => {
              const selected = activeSize === s;
              return (
                <button
                  key={s}
                  type="button"
                  onClick={() => updateParam("size", selected ? null : s)}
                  className={cn(
                    "border px-3 py-1.5 text-xs transition-colors",
                    selected
                      ? "border-[#0B0B0B] bg-[#0B0B0B] text-[#FAF8F5]"
                      : "border-[#E5DFD5] bg-white text-[#5C534A] hover:border-[#B69A60]"
                  )}
                >
                  {s}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {hasFilters && (
        <button
          type="button"
          onClick={clearAllFilters}
          className="text-xs uppercase tracking-[0.18em] text-[#B69A60] hover:text-[#191511] underline underline-offset-4"
        >
          Clear All Filters
        </button>
      )}
    </div>
  );

  return (
    <div className="bg-[#FAF8F5] pt-28 sm:pt-32 pb-24 min-h-screen">
      {/* Header Banner */}
      <div className="border-b border-[#E5DFD5] bg-white pb-12 pt-6">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#5C534A]">
            {breadcrumbs.map((bc, idx) => (
              <React.Fragment key={bc.label}>
                {idx > 0 && <ChevronRight className="h-3 w-3 text-[#A79B8B]" />}
                {bc.href ? (
                  <Link href={bc.href} className="hover:text-[#191511] transition-colors">
                    {bc.label}
                  </Link>
                ) : (
                  <span className="text-[#191511] font-medium">{bc.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>

          <p className="eyebrow text-[#B69A60]">{eyebrow}</p>
          <h1 className="heading-editorial mt-2 text-[#191511]">{title}</h1>
          {description && (
            <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#5C534A] leading-relaxed">
              {description}
            </p>
          )}

          {/* Subcategory Pills */}
          {subcategories.length > 0 && (
            <div className="mt-7 flex flex-wrap gap-2.5">
              {subcategories.map((sub) => (
                <Link
                  key={sub.href}
                  href={sub.href}
                  className={cn(
                    "border px-4 py-2 text-[11px] uppercase tracking-[0.18em] transition-colors",
                    sub.active
                      ? "border-[#0B0B0B] bg-[#0B0B0B] text-[#FAF8F5]"
                      : "border-[#E5DFD5] bg-[#FAF8F5] text-[#191511] hover:border-[#B69A60]"
                  )}
                >
                  {sub.name}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Toolbar & Grid */}
      <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12 pt-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5DFD5] pb-5 mb-8">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex lg:hidden items-center gap-2 border border-[#191511]/25 bg-white px-4 py-2 text-xs uppercase tracking-[0.18em]"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" /> Filters
            </button>
            <p className="text-xs uppercase tracking-[0.18em] text-[#5C534A]">
              {totalCount} {totalCount === 1 ? "Piece" : "Pieces"}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <label htmlFor="catalog-sort" className="text-xs uppercase tracking-[0.18em] text-[#5C534A]">
              Sort
            </label>
            <select
              id="catalog-sort"
              value={activeSort}
              onChange={(e) => updateParam("sort", e.target.value)}
              className="border border-[#E5DFD5] bg-white px-3.5 py-2 text-xs tracking-wide text-[#191511] focus:border-[#B69A60] focus:outline-none"
            >
              <option value="featured">Curated</option>
              <option value="newest">Newest Arrivals</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Desktop Sidebar Filters */}
          <aside className="hidden lg:block lg:col-span-3 pr-4">
            <FilterControls />
          </aside>

          {/* Product Grid */}
          <div className="lg:col-span-9">
            {products.length === 0 ? (
              <div className="border border-[#E5DFD5] bg-white p-14 text-center">
                <p className="font-display text-2xl text-[#191511]">
                  No pieces currently match this selection
                </p>
                <p className="mt-2 text-sm text-[#5C534A] max-w-md mx-auto">
                  This category is prepared for upcoming R &amp; K ATELIER releases, or your
                  active filters narrowed out available pieces.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-4">
                  {hasFilters && (
                    <button
                      type="button"
                      onClick={clearAllFilters}
                      className="border border-[#191511] px-6 py-3 text-xs uppercase tracking-[0.2em] hover:bg-[#F3F0E9]"
                    >
                      Clear Filters
                    </button>
                  )}
                  <Link
                    href="/shop"
                    className="bg-[#0B0B0B] px-6 py-3 text-xs uppercase tracking-[0.2em] text-[#FAF8F5] hover:bg-[#302018]"
                  >
                    Explore All Pieces
                  </Link>
                </div>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-10">
                  {products.map((product) => (
                    <ProductCard key={product.id} product={product} theme="light" />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="mt-14 flex items-center justify-center gap-2">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => goToPage(p)}
                        className={cn(
                          "h-10 w-10 border text-xs transition-colors",
                          p === currentPage
                            ? "border-[#0B0B0B] bg-[#0B0B0B] text-[#FAF8F5]"
                            : "border-[#E5DFD5] bg-white text-[#191511] hover:border-[#B69A60]"
                        )}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 bg-[#0B0B0B]/55"
          />
          <div className="relative z-10 flex w-full max-w-xs flex-col bg-[#FAF8F5] p-6 shadow-2xl overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#E5DFD5] pb-4 mb-6">
              <h2 className="font-display text-xl">Filter Catalogue</h2>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close filters"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <FilterControls />
          </div>
        </div>
      )}
    </div>
  );
}
