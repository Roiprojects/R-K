"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Edit2, Trash2, X, Search } from "lucide-react";
import { formatPrice } from "@/lib/currency";
import { PriceDisplay } from "./PriceDisplay";

interface AdminProductItem {
  id: string;
  name: string;
  slug: string;
  sku: string;
  subtitle: string | null;
  description: string;
  materials: string | null;
  careInstructions: string | null;
  specifications: { key: string; value: string }[];
  priceCents: number;
  priceOverrides: Record<string, number>;
  categoryId: string;
  brandId: string | null;
  subBrandId: string | null;
  isFeatured: boolean;
  isNewArrival: boolean;
  isBestseller: boolean;
  isActive: boolean;
  category: { id: string; name: string; fullPath: string };
  brand?: { id: string; name: string } | null;
  subBrand?: { id: string; name: string } | null;
  images: { id: string; url: string; alt: string }[];
  variants: {
    id: string;
    sku: string;
    colorName: string;
    colorHex: string;
    size: string;
    stock: number;
  }[];
}

interface Props {
  products: AdminProductItem[];
  categories: { id: string; name: string; fullPath: string }[];
  brands: { id: string; name: string; subBrands: { id: string; name: string }[] }[];
  colorAttrs: { name: string; value: string }[];
  sizeAttrs: { name: string; value: string; departmentSlug: string }[];
  regions: { countryCode: string; countryName: string; currencyCode: string; currencySymbol: string; exchangeRate: number }[];
}

const IMAGE_PRESETS = [
  "/images/prod-leather-jacket.jpg",
  "/images/prod-handbag.jpg",
  "/images/prod-wallet.jpg",
  "/images/prod-earrings.jpg",
  "/images/prod-boots.jpg",
  "/images/prod-silk-dress.jpg",
  "/images/prod-cashmere-throw.jpg",
  "/images/prod-belt.jpg",
  "/images/cat-clothing.jpg",
  "/images/cat-footwear.jpg",
  "/images/cat-leather-goods.jpg",
  "/images/cat-textiles.jpg",
  "/images/cat-accessories.jpg",
];

export function AdminProductsManager({
  products,
  categories,
  brands,
  colorAttrs,
  sizeAttrs,
  regions,
}: Props) {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [brandFilter, setBrandFilter] = useState("ALL");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  // Editor form state
  const [name, setName] = useState("");
  const [sku, setSku] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [description, setDescription] = useState("");
  const [materials, setMaterials] = useState("");
  const [careInstructions, setCareInstructions] = useState("");
  const [priceDollars, setPriceDollars] = useState("450");
  const [inrOverride, setInrOverride] = useState("");
  const [eurOverride, setEurOverride] = useState("");
  const [gbpOverride, setGbpOverride] = useState("");
  const [categoryId, setCategoryId] = useState(categories[0]?.id || "");
  const [brandId, setBrandId] = useState(brands[0]?.id || "");
  const [subBrandId, setSubBrandId] = useState(brands[0]?.subBrands[0]?.id || "");
  const [imageUrl, setImageUrl] = useState(IMAGE_PRESETS[0]);
  const [isFeatured, setIsFeatured] = useState(false);
  const [isNewArrival, setIsNewArrival] = useState(true);
  const [isBestseller, setIsBestseller] = useState(false);
  const [isActive, setIsActive] = useState(true);
  const [specs, setSpecs] = useState<{ key: string; value: string }[]>([
    { key: "Composition", value: "Full-Grain Calfskin" },
  ]);
  const [variants, setVariants] = useState<
    { sku: string; colorName: string; colorHex: string; size: string; stock: number }[]
  >([
    { sku: "RK-NEW-BLK-M", colorName: "Obsidian Black", colorHex: "#0B0B0B", size: "M", stock: 10 },
  ]);

  const selectedBrandObj = brands.find((b) => b.id === brandId);
  const subBrandOptions = selectedBrandObj?.subBrands || [];

  const openCreate = () => {
    setEditingId(null);
    setName("");
    setSku(`RK-${Date.now().toString(36).toUpperCase().slice(-5)}`);
    setSubtitle("");
    setDescription("");
    setMaterials("");
    setCareInstructions("");
    setPriceDollars("450");
    setInrOverride("");
    setEurOverride("");
    setGbpOverride("");
    setCategoryId(categories[0]?.id || "");
    setBrandId(brands[0]?.id || "");
    setSubBrandId(brands[0]?.subBrands[0]?.id || "");
    setImageUrl(IMAGE_PRESETS[0]);
    setIsFeatured(false);
    setIsNewArrival(true);
    setIsBestseller(false);
    setIsActive(true);
    setSpecs([
      { key: "Composition", value: "" },
      { key: "Hardware", value: "" },
    ]);
    setVariants([
      {
        sku: `RK-${Date.now().toString(36).toUpperCase().slice(-4)}-BLK-M`,
        colorName: colorAttrs[0]?.name || "Obsidian Black",
        colorHex: colorAttrs[0]?.value || "#0B0B0B",
        size: sizeAttrs[0]?.value || "M",
        stock: 10,
      },
    ]);
    setModalOpen(true);
  };

  const openEdit = (p: AdminProductItem) => {
    setEditingId(p.id);
    setName(p.name);
    setSku(p.sku);
    setSubtitle(p.subtitle || "");
    setDescription(p.description || "");
    setMaterials(p.materials || "");
    setCareInstructions(p.careInstructions || "");
    setPriceDollars(String(p.priceCents / 100));
    setInrOverride(p.priceOverrides?.INR ? String(p.priceOverrides.INR / 100) : "");
    setEurOverride(p.priceOverrides?.EUR ? String(p.priceOverrides.EUR / 100) : "");
    setGbpOverride(p.priceOverrides?.GBP ? String(p.priceOverrides.GBP / 100) : "");
    setCategoryId(p.categoryId);
    setBrandId(p.brandId || brands[0]?.id || "");
    setSubBrandId(p.subBrandId || "");
    setImageUrl(p.images[0]?.url || IMAGE_PRESETS[0]);
    setIsFeatured(p.isFeatured);
    setIsNewArrival(p.isNewArrival);
    setIsBestseller(p.isBestseller);
    setIsActive(p.isActive);
    setSpecs(
      p.specifications && p.specifications.length > 0
        ? p.specifications
        : [{ key: "Composition", value: p.materials || "" }]
    );
    setVariants(
      p.variants.map((v) => ({
        sku: v.sku,
        colorName: v.colorName,
        colorHex: v.colorHex,
        size: v.size,
        stock: v.stock,
      }))
    );
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setNotice(null);

    const priceOverrides: Record<string, number> = {};
    if (inrOverride && Number(inrOverride) > 0) priceOverrides.INR = Math.round(Number(inrOverride) * 100);
    if (eurOverride && Number(eurOverride) > 0) priceOverrides.EUR = Math.round(Number(eurOverride) * 100);
    if (gbpOverride && Number(gbpOverride) > 0) priceOverrides.GBP = Math.round(Number(gbpOverride) * 100);

    const payload = {
      id: editingId,
      name,
      sku,
      subtitle,
      description,
      materials,
      careInstructions,
      priceDollars: Number(priceDollars),
      priceOverrides,
      categoryId,
      brandId,
      subBrandId: subBrandId || null,
      imageUrl,
      isFeatured,
      isNewArrival,
      isBestseller,
      isActive,
      specifications: specs,
      variants,
    };

    const res = await fetch("/api/admin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: editingId ? "UPDATE_PRODUCT" : "CREATE_PRODUCT",
        payload,
      }),
    });

    setSaving(false);
    if (res.ok) {
      setModalOpen(false);
      setNotice(editingId ? `Updated "${name}" successfully.` : `Added "${name}" to catalogue.`);
      router.refresh();
    } else {
      setNotice("Failed to save product. Please verify fields.");
    }
  };

  const handleDelete = async (id: string, prodName: string) => {
    if (!confirm(`Delete "${prodName}" permanently?`)) return;
    await fetch("/api/admin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "DELETE_PRODUCT", payload: { id } }),
    });
    setNotice(`Deleted "${prodName}".`);
    router.refresh();
  };

  const filtered = products.filter((p) => {
    const matchesSearch =
      !search.trim() ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.sku.toLowerCase().includes(search.toLowerCase()) ||
      p.category.fullPath.toLowerCase().includes(search.toLowerCase());
    const matchesBrand = brandFilter === "ALL" || p.brandId === brandFilter;
    return matchesSearch && matchesBrand;
  });

  const baseUsd = Number(priceDollars) || 0;

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white border border-[#E5DFD5] p-4">
        <div className="flex flex-wrap items-center gap-3 flex-1">
          <div className="relative flex-1 min-w-[220px] max-w-sm">
            <Search className="h-4 w-4 text-[#A79B8B] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              placeholder="Search products, accessories, SKU, category..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border border-[#E5DFD5] pl-9 pr-3 py-2 text-xs focus:border-[#B69A60] focus:outline-none"
            />
          </div>

          <select
            value={brandFilter}
            onChange={(e) => setBrandFilter(e.target.value)}
            className="border border-[#E5DFD5] px-3 py-2 text-xs bg-white"
          >
            <option value="ALL">All Brands ({products.length})</option>
            {brands.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 bg-[#0B0B0B] px-5 py-2.5 text-xs uppercase tracking-[0.2em] text-[#D4BE8C] hover:bg-[#302018]"
        >
          <Plus className="h-4 w-4" /> Add Product / Accessory
        </button>
      </div>

      {notice && (
        <div className="border border-[#B69A60]/45 bg-[#F3F0E9] px-4 py-3 text-xs text-[#50382B]">
          {notice}
        </div>
      )}

      {/* Products Table */}
      <div className="bg-white border border-[#E5DFD5] overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-[#E5DFD5] bg-[#FAF8F5] uppercase tracking-[0.15em] text-[#5C534A]">
              <th className="p-3.5">Product / Accessory</th>
              <th className="p-3.5">Brand / Sub-Brand</th>
              <th className="p-3.5">Category</th>
              <th className="p-3.5">Active Regional Price (Base USD)</th>
              <th className="p-3.5">Variants &amp; Stock</th>
              <th className="p-3.5">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5DFD5]">
            {filtered.map((p) => {
              const totalStock = p.variants.reduce((s, v) => s + v.stock, 0);
              return (
                <tr key={p.id} className="hover:bg-[#FAF8F5]/60">
                  <td className="p-3.5">
                    <p className="font-medium text-sm text-[#191511]">{p.name}</p>
                    <p className="font-mono text-[10px] text-[#A79B8B]">
                      {p.sku} · {p.isActive ? "Active" : "Hidden"}
                    </p>
                  </td>
                  <td className="p-3.5">
                    <p className="font-medium">{p.brand?.name || "—"}</p>
                    <p className="text-[11px] text-[#5C534A]">{p.subBrand?.name || ""}</p>
                  </td>
                  <td className="p-3.5 text-[#5C534A]">{p.category.fullPath}</td>
                  <td className="p-3.5">
                    <p className="font-medium text-sm text-[#191511]">
                      <PriceDisplay cents={p.priceCents} overrides={p.priceOverrides} />
                    </p>
                    <p className="text-[11px] text-[#B69A60]">
                      Base: {formatPrice(p.priceCents)}
                    </p>
                  </td>
                  <td className="p-3.5">
                    <p>{totalStock} units</p>
                    <p className="text-[11px] text-[#5C534A]">
                      {p.variants.length} size/color option(s)
                    </p>
                  </td>
                  <td className="p-3.5">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openEdit(p)}
                        className="inline-flex items-center gap-1 border border-[#191511] px-2.5 py-1.5 text-[10px] uppercase tracking-wider hover:bg-[#0B0B0B] hover:text-[#FAF8F5]"
                      >
                        <Edit2 className="h-3 w-3" /> Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(p.id, p.name)}
                        aria-label={`Delete ${p.name}`}
                        className="border border-red-200 p-1.5 text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Full Product & Accessories Editor Modal */}
      {modalOpen && (
        <div
          data-lenis-prevent
          onWheel={(e) => e.stopPropagation()}
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#0B0B0B]/70 p-4 sm:p-8 overflow-y-auto overscroll-contain"
        >
          <div className="w-full max-w-4xl bg-[#FAF8F5] border border-[#D4BE8C]/50 shadow-2xl my-6">
            <div className="flex items-center justify-between bg-[#0B0B0B] text-[#FAF8F5] px-6 py-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#D4BE8C]">
                  {editingId ? "Edit Product / Accessory" : "Create New Product / Accessory"}
                </p>
                <h2 className="font-display text-2xl">{name || "Untitled Creation"}</h2>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-2 text-[#A79B8B] hover:text-[#FAF8F5]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-6">
              {/* Basic Details */}
              <div className="bg-white border border-[#E5DFD5] p-5 space-y-4">
                <h3 className="text-xs uppercase tracking-[0.2em] text-[#B69A60] font-semibold">
                  1. Core Information &amp; Taxonomy
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-[10px] uppercase tracking-wider text-[#5C534A] mb-1">
                      Product / Accessory Name *
                    </label>
                    <input required value={name} onChange={(e) => setName(e.target.value)} className="w-full border border-[#E5DFD5] px-3 py-2 text-sm" />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-[#5C534A] mb-1">
                      SKU *
                    </label>
                    <input required value={sku} onChange={(e) => setSku(e.target.value)} className="w-full border border-[#E5DFD5] px-3 py-2 text-sm font-mono" />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-[#5C534A] mb-1">
                      Brand
                    </label>
                    <select
                      value={brandId}
                      onChange={(e) => {
                        setBrandId(e.target.value);
                        const b = brands.find((x) => x.id === e.target.value);
                        setSubBrandId(b?.subBrands[0]?.id || "");
                      }}
                      className="w-full border border-[#E5DFD5] px-3 py-2 text-xs bg-white"
                    >
                      {brands.map((b) => (
                        <option key={b.id} value={b.id}>{b.name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-[#5C534A] mb-1">
                      Sub-Brand
                    </label>
                    <select
                      value={subBrandId}
                      onChange={(e) => setSubBrandId(e.target.value)}
                      className="w-full border border-[#E5DFD5] px-3 py-2 text-xs bg-white"
                    >
                      <option value="">— None —</option>
                      {subBrandOptions.map((sb) => (
                        <option key={sb.id} value={sb.id}>{sb.name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-[#5C534A] mb-1">
                      Category / Sub-Category *
                    </label>
                    <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)} className="w-full border border-[#E5DFD5] px-3 py-2 text-xs bg-white">
                      {categories.map((c) => (
                        <option key={c.id} value={c.id}>{c.fullPath}</option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-[10px] uppercase tracking-wider text-[#5C534A] mb-1">
                      Subtitle / Tagline
                    </label>
                    <input value={subtitle} onChange={(e) => setSubtitle(e.target.value)} className="w-full border border-[#E5DFD5] px-3 py-2 text-xs" />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-[#5C534A] mb-1">
                      Product Image
                    </label>
                    <select value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} className="w-full border border-[#E5DFD5] px-3 py-2 text-xs bg-white">
                      {IMAGE_PRESETS.map((img) => (
                        <option key={img} value={img}>{img.replace("/images/", "")}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <textarea rows={3} placeholder="Full product description..." value={description} onChange={(e) => setDescription(e.target.value)} className="w-full border border-[#E5DFD5] px-3 py-2 text-xs" />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input placeholder="Materials (e.g. 100% Full-Grain Calfskin)" value={materials} onChange={(e) => setMaterials(e.target.value)} className="border border-[#E5DFD5] px-3 py-2 text-xs" />
                  <input placeholder="Care instructions" value={careInstructions} onChange={(e) => setCareInstructions(e.target.value)} className="border border-[#E5DFD5] px-3 py-2 text-xs" />
                </div>

                <div className="flex flex-wrap gap-5 pt-1 text-xs">
                  <label className="inline-flex items-center gap-2"><input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} /> Active</label>
                  <label className="inline-flex items-center gap-2"><input type="checkbox" checked={isNewArrival} onChange={(e) => setIsNewArrival(e.target.checked)} /> New Arrival</label>
                  <label className="inline-flex items-center gap-2"><input type="checkbox" checked={isFeatured} onChange={(e) => setIsFeatured(e.target.checked)} /> Featured</label>
                  <label className="inline-flex items-center gap-2"><input type="checkbox" checked={isBestseller} onChange={(e) => setIsBestseller(e.target.checked)} /> Bestseller</label>
                </div>
              </div>

              {/* Multi-Currency Pricing */}
              <div className="bg-white border border-[#E5DFD5] p-5 space-y-4">
                <h3 className="text-xs uppercase tracking-[0.2em] text-[#B69A60] font-semibold">
                  2. Global Pricing &amp; Currency Overrides
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-[#5C534A] mb-1">
                      Base Price (USD $) *
                    </label>
                    <input required type="number" step="0.01" value={priceDollars} onChange={(e) => setPriceDollars(e.target.value)} className="w-full border border-[#191511] px-3 py-2 text-sm font-semibold" />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-[#5C534A] mb-1">
                      India Override (INR ₹)
                    </label>
                    <input type="number" placeholder={`Auto: ₹${Math.round(baseUsd * 84.5).toLocaleString("en-IN")}`} value={inrOverride} onChange={(e) => setInrOverride(e.target.value)} className="w-full border border-[#E5DFD5] px-3 py-2 text-xs" />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-[#5C534A] mb-1">
                      Europe Override (EUR €)
                    </label>
                    <input type="number" placeholder={`Auto: €${Math.round(baseUsd * 0.92)}`} value={eurOverride} onChange={(e) => setEurOverride(e.target.value)} className="w-full border border-[#E5DFD5] px-3 py-2 text-xs" />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider text-[#5C534A] mb-1">
                      UK Override (GBP £)
                    </label>
                    <input type="number" placeholder={`Auto: £${Math.round(baseUsd * 0.79)}`} value={gbpOverride} onChange={(e) => setGbpOverride(e.target.value)} className="w-full border border-[#E5DFD5] px-3 py-2 text-xs" />
                  </div>
                </div>
                <div className="flex flex-wrap gap-3 text-[11px] text-[#5C534A] bg-[#FAF8F5] p-3 border border-[#E5DFD5]">
                  {regions.slice(0, 6).map((r) => (
                    <span key={r.countryCode}>
                      <strong>{r.countryCode}:</strong> {r.currencySymbol}
                      {Math.round(baseUsd * r.exchangeRate).toLocaleString()}
                    </span>
                  ))}
                </div>
              </div>

              {/* Size-wise & Color-wise Variants */}
              <div className="bg-white border border-[#E5DFD5] p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs uppercase tracking-[0.2em] text-[#B69A60] font-semibold">
                    3. Size-Wise &amp; Color-Wise Variants
                  </h3>
                  <button
                    type="button"
                    onClick={() =>
                      setVariants([
                        ...variants,
                        {
                          sku: `${sku || "RK"}-V${variants.length + 1}`,
                          colorName: colorAttrs[0]?.name || "Obsidian Black",
                          colorHex: colorAttrs[0]?.value || "#0B0B0B",
                          size: sizeAttrs[0]?.value || "One Size",
                          stock: 10,
                        },
                      ])
                    }
                    className="text-xs uppercase tracking-wider text-[#B69A60] hover:text-[#191511]"
                  >
                    + Add Variant
                  </button>
                </div>

                <div className="space-y-2.5">
                  {variants.map((v, idx) => (
                    <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                      <input
                        placeholder="SKU"
                        value={v.sku}
                        onChange={(e) => {
                          const next = [...variants];
                          next[idx].sku = e.target.value;
                          setVariants(next);
                        }}
                        className="col-span-3 border border-[#E5DFD5] px-2.5 py-1.5 text-xs font-mono"
                      />
                      <select
                        value={v.colorName}
                        onChange={(e) => {
                          const found = colorAttrs.find((c) => c.name === e.target.value);
                          const next = [...variants];
                          next[idx].colorName = e.target.value;
                          if (found) next[idx].colorHex = found.value;
                          setVariants(next);
                        }}
                        className="col-span-3 border border-[#E5DFD5] px-2 py-1.5 text-xs bg-white"
                      >
                        {colorAttrs.map((c) => (
                          <option key={c.name} value={c.name}>{c.name}</option>
                        ))}
                      </select>
                      <input
                        type="color"
                        value={v.colorHex}
                        onChange={(e) => {
                          const next = [...variants];
                          next[idx].colorHex = e.target.value;
                          setVariants(next);
                        }}
                        className="col-span-1 h-8 w-full border border-[#E5DFD5] p-0.5"
                      />
                      <select
                        value={v.size}
                        onChange={(e) => {
                          const next = [...variants];
                          next[idx].size = e.target.value;
                          setVariants(next);
                        }}
                        className="col-span-2 border border-[#E5DFD5] px-2 py-1.5 text-xs bg-white"
                      >
                        {sizeAttrs.map((s) => (
                          <option key={s.value} value={s.value}>{s.value}</option>
                        ))}
                      </select>
                      <input
                        type="number"
                        min={0}
                        placeholder="Stock"
                        value={v.stock}
                        onChange={(e) => {
                          const next = [...variants];
                          next[idx].stock = Number(e.target.value);
                          setVariants(next);
                        }}
                        className="col-span-2 border border-[#E5DFD5] px-2.5 py-1.5 text-xs"
                      />
                      <button
                        type="button"
                        onClick={() => setVariants(variants.filter((_, i) => i !== idx))}
                        className="col-span-1 text-red-700 hover:bg-red-50 p-1.5 flex justify-center"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Product Specifications */}
              <div className="bg-white border border-[#E5DFD5] p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs uppercase tracking-[0.2em] text-[#B69A60] font-semibold">
                    4. Product Specifications
                  </h3>
                  <button
                    type="button"
                    onClick={() => setSpecs([...specs, { key: "", value: "" }])}
                    className="text-xs uppercase tracking-wider text-[#B69A60] hover:text-[#191511]"
                  >
                    + Add Specification
                  </button>
                </div>
                {specs.map((s, idx) => (
                  <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                    <input
                      placeholder="Spec Key (e.g. Origin, Weight, Hardware)"
                      value={s.key}
                      onChange={(e) => {
                        const next = [...specs];
                        next[idx].key = e.target.value;
                        setSpecs(next);
                      }}
                      className="col-span-4 border border-[#E5DFD5] px-2.5 py-1.5 text-xs"
                    />
                    <input
                      placeholder="Spec Value"
                      value={s.value}
                      onChange={(e) => {
                        const next = [...specs];
                        next[idx].value = e.target.value;
                        setSpecs(next);
                      }}
                      className="col-span-7 border border-[#E5DFD5] px-2.5 py-1.5 text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => setSpecs(specs.filter((_, i) => i !== idx))}
                      className="col-span-1 text-red-700 p-1.5 flex justify-center"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="border border-[#191511] px-6 py-3 text-xs uppercase tracking-[0.2em]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="bg-[#0B0B0B] px-8 py-3 text-xs uppercase tracking-[0.22em] text-[#D4BE8C] hover:bg-[#302018] disabled:opacity-50"
                >
                  {saving ? "Saving..." : editingId ? "Save Product Changes" : "Create Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
