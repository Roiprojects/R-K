"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Heart,
  Plus,
  Minus,
  Check,
  ShieldCheck,
  Truck,
  RotateCcw,
  ZoomIn,
  X,
  Star,
} from "lucide-react";
import { cn } from "@/lib/currency";
import { useShopStore } from "@/store/useShopStore";
import { ProductCard, ProductCardData } from "./ProductCard";
import { PriceDisplay } from "./PriceDisplay";

interface ProductDetailProps {
  product: {
    id: string;
    name: string;
    slug: string;
    sku: string;
    subtitle: string | null;
    description: string;
    materials: string | null;
    careInstructions: string | null;
    specifications?: { key: string; value: string }[];
    priceCents: number;
    priceOverrides?: Record<string, number>;
    category: { name: string; fullPath: string };
    images: { id: string; url: string; alt: string }[];
    variants: {
      id: string;
      sku: string;
      colorName: string;
      colorHex: string;
      size: string;
      priceCents: number | null;
      stock: number;
    }[];
    reviews: {
      id: string;
      authorName: string;
      rating: number;
      title: string;
      body: string;
      createdAt: string;
    }[];
  };
  relatedProducts: ProductCardData[];
}

export function ProductDetailClient({ product, relatedProducts }: ProductDetailProps) {
  const { addToCart, toggleWishlist, isInWishlist } = useShopStore();
  const [mounted, setMounted] = useState(false);

  const uniqueColors = Array.from(
    new Map(product.variants.map((v) => [v.colorName, v.colorHex])).entries()
  );

  const initialVariant = product.variants.find((v) => v.stock > 0) || product.variants[0];
  const [selectedColor, setSelectedColor] = useState(initialVariant?.colorName || "");
  const [selectedVariantId, setSelectedVariantId] = useState(initialVariant?.id || "");
  const [quantity, setQuantity] = useState(1);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<string>("description");

  // Review submission state
  const [reviewName, setReviewName] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState("");
  const [reviewBody, setReviewBody] = useState("");
  const [reviewStatus, setReviewStatus] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const variantsForColor = product.variants.filter((v) => v.colorName === selectedColor);
  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ||
    variantsForColor[0] ||
    product.variants[0];

  const handleSelectColor = (color: string) => {
    setSelectedColor(color);
    const matching = product.variants.filter((v) => v.colorName === color);
    const firstAvail = matching.find((v) => v.stock > 0) || matching[0];
    if (firstAvail) {
      setSelectedVariantId(firstAvail.id);
      setQuantity(1);
    }
  };

  const activePrice = activeVariant?.priceCents ?? product.priceCents;
  const inStock = (activeVariant?.stock ?? 0) > 0;
  const saved = mounted ? isInWishlist(product.id) : false;

  const handleAddToCart = () => {
    if (!activeVariant || !inStock) return;
    addToCart({
      productId: product.id,
      variantId: activeVariant.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0]?.url || "/images/prod-handbag.jpg",
      colorName: activeVariant.colorName,
      size: activeVariant.size,
      priceCents: activePrice,
      quantity,
      maxStock: activeVariant.stock,
    });
  };

  const handleWishlist = () => {
    toggleWishlist({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0]?.url || "/images/prod-handbag.jpg",
      priceCents: activePrice,
      subtitle: product.subtitle,
      defaultVariantId: activeVariant?.id,
      defaultColorName: activeVariant?.colorName,
      defaultSize: activeVariant?.size,
      defaultStock: activeVariant?.stock,
    });
  };

  const submitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    setReviewStatus("Submitting review...");
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: product.id,
          authorName: reviewName,
          rating: reviewRating,
          title: reviewTitle,
          body: reviewBody,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setReviewStatus("Thank you. Your review has been submitted for atelier moderation.");
        setReviewName("");
        setReviewTitle("");
        setReviewBody("");
      } else {
        setReviewStatus(data.error || "Unable to submit review.");
      }
    } catch {
      setReviewStatus("Network error while submitting review.");
    }
  };

  return (
    <div className="bg-[#FAF8F5] pt-28 sm:pt-32 pb-24">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs text-[#5C534A]">
          <Link href="/" className="hover:text-[#191511]">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-[#191511]">Shop</Link>
          <span>/</span>
          <Link href={`/category/${product.category.fullPath}`} className="hover:text-[#191511]">
            {product.category.name}
          </Link>
          <span>/</span>
          <span className="text-[#191511] font-medium">{product.name}</span>
        </nav>

        {/* Main 2-Column Luxury PDP */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F3F0E9] border border-[#E5DFD5] group">
              {product.images[activeImageIdx] && (
                <Image
                  src={product.images[activeImageIdx].url}
                  alt={product.images[activeImageIdx].alt || product.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              )}
              <button
                type="button"
                onClick={() => setZoomOpen(true)}
                aria-label="Zoom product image"
                className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#191511] hover:bg-[#0B0B0B] hover:text-[#D4BE8C] transition-colors"
              >
                <ZoomIn className="h-4 w-4" />
              </button>
            </div>

            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {product.images.map((img, idx) => (
                  <button
                    key={img.id}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    className={cn(
                      "relative aspect-[3/4] overflow-hidden bg-[#F3F0E9] border transition-colors",
                      idx === activeImageIdx ? "border-[#B69A60] ring-1 ring-[#B69A60]" : "border-[#E5DFD5]"
                    )}
                  >
                    <Image
                      src={img.url}
                      alt={img.alt}
                      fill
                      sizes="180px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Sticky Product Info */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 bg-white border border-[#E5DFD5] p-7 sm:p-10 space-y-7">
            <div>
              <p className="eyebrow text-[#B69A60]">{product.category.name}</p>
              <h1 className="heading-section mt-2 text-[#191511]">{product.name}</h1>
              {product.subtitle && (
                <p className="mt-2 text-sm text-[#5C534A]">{product.subtitle}</p>
              )}
              <div className="mt-4 flex items-baseline justify-between">
                <p className="font-display text-3xl text-[#191511]">
                  <PriceDisplay cents={activePrice} overrides={product.priceOverrides} />
                </p>
                <span className="text-[11px] uppercase tracking-[0.18em] text-[#5C534A]">
                  SKU: {activeVariant?.sku || product.sku}
                </span>
              </div>
            </div>

            <div className="h-px bg-[#E5DFD5]" />

            {/* Colour Selection */}
            {uniqueColors.length > 0 && (
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#5C534A] mb-3">
                  Colour: <span className="text-[#191511] font-medium">{selectedColor}</span>
                </p>
                <div className="flex flex-wrap gap-3">
                  {uniqueColors.map(([colorName, hex]) => (
                    <button
                      key={colorName}
                      type="button"
                      onClick={() => handleSelectColor(colorName)}
                      aria-label={`Select colour ${colorName}`}
                      className={cn(
                        "flex items-center gap-2 border px-3.5 py-2 text-xs transition-all",
                        selectedColor === colorName
                          ? "border-[#0B0B0B] bg-[#FAF8F5] text-[#191511] font-medium"
                          : "border-[#E5DFD5] text-[#5C534A] hover:border-[#B69A60]"
                      )}
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-black/20"
                        style={{ backgroundColor: hex }}
                      />
                      {colorName}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size / Variant Selection */}
            {variantsForColor.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs uppercase tracking-[0.2em] text-[#5C534A]">
                    Size / Edition
                  </p>
                  <Link
                    href="/size-guide"
                    className="text-xs underline underline-offset-4 text-[#B69A60] hover:text-[#191511]"
                  >
                    Size Guide
                  </Link>
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                  {variantsForColor.map((variant) => {
                    const outOfStock = variant.stock <= 0;
                    const selected = activeVariant?.id === variant.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        disabled={outOfStock}
                        onClick={() => {
                          setSelectedVariantId(variant.id);
                          setQuantity(1);
                        }}
                        className={cn(
                          "border py-2.5 text-xs tracking-wide transition-colors",
                          selected
                            ? "border-[#0B0B0B] bg-[#0B0B0B] text-[#FAF8F5]"
                            : outOfStock
                            ? "border-[#E5DFD5] bg-[#F3F0E9] text-[#A79B8B] line-through cursor-not-allowed"
                            : "border-[#E5DFD5] bg-white text-[#191511] hover:border-[#B69A60]"
                        )}
                      >
                        {variant.size}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quantity & Availability */}
            <div className="flex items-center justify-between gap-4">
              <div className="inline-flex items-center border border-[#E5DFD5]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="px-3.5 py-2.5 text-[#5C534A] hover:text-[#191511]"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-10 text-center text-sm font-medium">{quantity}</span>
                <button
                  type="button"
                  onClick={() =>
                    setQuantity((q) => Math.min(activeVariant?.stock ?? 1, q + 1))
                  }
                  aria-label="Increase quantity"
                  className="px-3.5 py-2.5 text-[#5C534A] hover:text-[#191511]"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <span className="text-xs text-[#5C534A]">
                {inStock ? (
                  <span className="inline-flex items-center gap-1.5 text-[#50382B]">
                    <Check className="h-3.5 w-3.5 text-[#B69A60]" /> Available ({activeVariant.stock} in stock)
                  </span>
                ) : (
                  <span className="text-red-700">Currently unavailable</span>
                )}
              </span>
            </div>

            {/* Primary CTA Buttons */}
            <div className="flex gap-3">
              <button
                type="button"
                disabled={!inStock}
                onClick={handleAddToCart}
                className="flex-1 bg-[#0B0B0B] py-4 text-xs uppercase tracking-[0.24em] font-medium text-[#FAF8F5] hover:bg-[#302018] transition-colors disabled:opacity-45 disabled:cursor-not-allowed"
              >
                {inStock ? "Add to Shopping Bag" : "Out of Stock"}
              </button>
              <button
                type="button"
                onClick={handleWishlist}
                aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
                className={cn(
                  "flex h-13 w-13 items-center justify-center border transition-colors",
                  saved
                    ? "border-[#0B0B0B] bg-[#0B0B0B] text-[#D4BE8C]"
                    : "border-[#E5DFD5] bg-white text-[#191511] hover:border-[#B69A60]"
                )}
              >
                <Heart className={cn("h-5 w-5 stroke-[1.5]", saved && "fill-current")} />
              </button>
            </div>

            {/* Atelier Assurances */}
            <div className="grid grid-cols-3 gap-3 border-y border-[#E5DFD5] py-4 text-center text-[11px] text-[#5C534A]">
              <div className="flex flex-col items-center gap-1.5">
                <Truck className="h-4 w-4 text-[#B69A60]" />
                <span>Insured Dispatch</span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#B69A60]" />
                <span>Atelier Packaging</span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <RotateCcw className="h-4 w-4 text-[#B69A60]" />
                <span>Concierge Returns</span>
              </div>
            </div>

            {/* Expandable Details Accordions */}
            <div className="divide-y divide-[#E5DFD5]">
              {[
                {
                  key: "description",
                  title: "Description & Craft",
                  content: product.description,
                },
                {
                  key: "specs",
                  title: "Product Specifications",
                  content:
                    product.specifications && product.specifications.length > 0
                      ? product.specifications.map((s) => `${s.key}: ${s.value}`).join("\n")
                      : "Specifications configurable in the Admin Panel.",
                },
                {
                  key: "materials",
                  title: "Materials & Product Care",
                  content: `${product.materials || "Specifications pending client confirmation."}\n\n${
                    product.careInstructions || ""
                  }`,
                },
                {
                  key: "delivery",
                  title: "Delivery & Returns",
                  content:
                    "Complimentary Atelier Standard Shipping on qualifying orders over $250. Express Insured Courier and White-Glove Priority available at checkout. Final shipping and return windows are configurable by R & K ATELIER.",
                },
              ].map((sec) => {
                const isOpen = openAccordion === sec.key;
                return (
                  <div key={sec.key} className="py-3.5">
                    <button
                      type="button"
                      onClick={() => setOpenAccordion(isOpen ? "" : sec.key)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between text-xs uppercase tracking-[0.2em] font-medium text-[#191511]"
                    >
                      <span>{sec.title}</span>
                      <span>{isOpen ? "−" : "+"}</span>
                    </button>
                    {isOpen && (
                      <p className="mt-3 text-sm leading-relaxed text-[#5C534A] whitespace-pre-line">
                        {sec.content}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Client Reviews Section */}
        <section className="mt-24 border-t border-[#E5DFD5] pt-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7">
              <p className="eyebrow text-[#B69A60]">Client Impressions</p>
              <h2 className="heading-section mt-2">Verified Reviews</h2>
              {product.reviews.length === 0 ? (
                <p className="mt-4 text-sm text-[#5C534A]">
                  No published reviews yet for this piece. Share your impression once you
                  have experienced it.
                </p>
              ) : (
                <div className="mt-8 space-y-6">
                  {product.reviews.map((rev) => (
                    <div key={rev.id} className="border border-[#E5DFD5] bg-white p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1 text-[#B69A60]">
                          {Array.from({ length: rev.rating }).map((_, i) => (
                            <Star key={i} className="h-3.5 w-3.5 fill-current" />
                          ))}
                        </div>
                        <span className="text-xs text-[#A79B8B]">
                          {new Date(rev.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <h3 className="font-display text-lg mt-2">{rev.title}</h3>
                      <p className="mt-2 text-sm text-[#5C534A] leading-relaxed">{rev.body}</p>
                      <p className="mt-3 text-xs uppercase tracking-[0.18em] text-[#191511]">
                        {rev.authorName}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-5 bg-white border border-[#E5DFD5] p-7">
              <h3 className="font-display text-2xl">Write a Review</h3>
              <p className="text-xs text-[#5C534A] mt-1">
                Reviews are moderated by the R &amp; K ATELIER team prior to publication.
              </p>
              <form onSubmit={submitReview} className="mt-6 space-y-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5C534A] mb-1">
                    Your Name
                  </label>
                  <input
                    required
                    value={reviewName}
                    onChange={(e) => setReviewName(e.target.value)}
                    className="w-full border border-[#E5DFD5] px-3.5 py-2.5 text-sm focus:border-[#B69A60] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5C534A] mb-1">
                    Rating
                  </label>
                  <select
                    value={reviewRating}
                    onChange={(e) => setReviewRating(Number(e.target.value))}
                    className="w-full border border-[#E5DFD5] px-3.5 py-2.5 text-sm focus:border-[#B69A60] focus:outline-none"
                  >
                    <option value={5}>5 — Exceptional</option>
                    <option value={4}>4 — Refined</option>
                    <option value={3}>3 — Satisfactory</option>
                    <option value={2}>2 — Below Expectation</option>
                    <option value={1}>1 — Poor</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5C534A] mb-1">
                    Headline
                  </label>
                  <input
                    required
                    value={reviewTitle}
                    onChange={(e) => setReviewTitle(e.target.value)}
                    className="w-full border border-[#E5DFD5] px-3.5 py-2.5 text-sm focus:border-[#B69A60] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-[#5C534A] mb-1">
                    Your Experience
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={reviewBody}
                    onChange={(e) => setReviewBody(e.target.value)}
                    className="w-full border border-[#E5DFD5] px-3.5 py-2.5 text-sm focus:border-[#B69A60] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#0B0B0B] py-3 text-xs uppercase tracking-[0.22em] text-[#FAF8F5] hover:bg-[#302018] transition-colors"
                >
                  Submit Review
                </button>
                {reviewStatus && (
                  <p className="text-xs text-[#50382B] mt-2">{reviewStatus}</p>
                )}
              </form>
            </div>
          </div>
        </section>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-24 border-t border-[#E5DFD5] pt-16">
            <p className="eyebrow text-[#B69A60]">Curated Pairing</p>
            <h2 className="heading-section mt-2 mb-10">You May Also Appreciate</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} theme="light" />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Image Zoom Lightbox Modal */}
      {zoomOpen && product.images[activeImageIdx] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Zoomed product view"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0B0B]/92 p-6"
          onClick={() => setZoomOpen(false)}
        >
          <button
            type="button"
            onClick={() => setZoomOpen(false)}
            aria-label="Close zoom"
            className="absolute top-6 right-6 p-2 text-[#FAF8F5] hover:text-[#D4BE8C]"
          >
            <X className="h-6 w-6" />
          </button>
          <div className="relative h-[85vh] w-full max-w-4xl">
            <Image
              src={product.images[activeImageIdx].url}
              alt={product.images[activeImageIdx].alt}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
