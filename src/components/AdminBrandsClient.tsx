"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2 } from "lucide-react";

interface BrandItem {
  id: string;
  name: string;
  slug: string;
  description: string;
  origin: string;
  subBrands: { id: string; name: string; description: string }[];
  _count: { products: number };
}

export function AdminBrandsClient({ brands }: { brands: BrandItem[] }) {
  const router = useRouter();
  const [brandName, setBrandName] = useState("");
  const [brandOrigin, setBrandOrigin] = useState("");
  const [brandDesc, setBrandDesc] = useState("");

  const [subBrandName, setSubBrandName] = useState("");
  const [subBrandParent, setSubBrandParent] = useState(brands[0]?.id || "");
  const [subBrandDesc, setSubBrandDesc] = useState("");

  const addBrand = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch("/api/admin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "CREATE_BRAND",
        payload: { name: brandName, origin: brandOrigin, description: brandDesc },
      }),
    });
    setBrandName("");
    setBrandOrigin("");
    setBrandDesc("");
    router.refresh();
  };

  const addSubBrand = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subBrandParent) return;
    await fetch("/api/admin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "CREATE_SUBBRAND",
        payload: { brandId: subBrandParent, name: subBrandName, description: subBrandDesc },
      }),
    });
    setSubBrandName("");
    setSubBrandDesc("");
    router.refresh();
  };

  const deleteBrand = async (id: string, name: string) => {
    if (!confirm(`Delete brand "${name}" and its sub-brands?`)) return;
    await fetch("/api/admin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "DELETE_BRAND", payload: { id } }),
    });
    router.refresh();
  };

  const deleteSubBrand = async (id: string) => {
    await fetch("/api/admin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "DELETE_SUBBRAND", payload: { id } }),
    });
    router.refresh();
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Add Brand */}
        <form onSubmit={addBrand} className="bg-white border border-[#E5DFD5] p-6 space-y-3">
          <h2 className="font-display text-xl">Add New Brand</h2>
          <input required placeholder="Brand Name (e.g. R & K Privé)" value={brandName} onChange={(e) => setBrandName(e.target.value)} className="w-full border border-[#E5DFD5] px-3 py-2 text-xs" />
          <input placeholder="Atelier Origin (e.g. Milan Studio)" value={brandOrigin} onChange={(e) => setBrandOrigin(e.target.value)} className="w-full border border-[#E5DFD5] px-3 py-2 text-xs" />
          <input placeholder="Brand Description" value={brandDesc} onChange={(e) => setBrandDesc(e.target.value)} className="w-full border border-[#E5DFD5] px-3 py-2 text-xs" />
          <button type="submit" className="inline-flex items-center gap-2 bg-[#0B0B0B] px-5 py-2.5 text-xs uppercase tracking-[0.2em] text-[#D4BE8C]">
            <Plus className="h-3.5 w-3.5" /> Add Brand
          </button>
        </form>

        {/* Add Sub-Brand */}
        <form onSubmit={addSubBrand} className="bg-white border border-[#E5DFD5] p-6 space-y-3">
          <h2 className="font-display text-xl">Add Sub-Brand</h2>
          <select value={subBrandParent} onChange={(e) => setSubBrandParent(e.target.value)} className="w-full border border-[#E5DFD5] px-3 py-2 text-xs bg-white">
            {brands.map((b) => (
              <option key={b.id} value={b.id}>Parent Brand: {b.name}</option>
            ))}
          </select>
          <input required placeholder="Sub-Brand Name (e.g. Privé Leather)" value={subBrandName} onChange={(e) => setSubBrandName(e.target.value)} className="w-full border border-[#E5DFD5] px-3 py-2 text-xs" />
          <input placeholder="Sub-Brand Description" value={subBrandDesc} onChange={(e) => setSubBrandDesc(e.target.value)} className="w-full border border-[#E5DFD5] px-3 py-2 text-xs" />
          <button type="submit" className="inline-flex items-center gap-2 bg-[#0B0B0B] px-5 py-2.5 text-xs uppercase tracking-[0.2em] text-[#D4BE8C]">
            <Plus className="h-3.5 w-3.5" /> Add Sub-Brand
          </button>
        </form>
      </div>

      {/* Brands Directory */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {brands.map((b) => (
          <div key={b.id} className="bg-white border border-[#E5DFD5] p-6 space-y-4">
            <div className="flex items-start justify-between border-b border-[#E5DFD5] pb-3">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#B69A60]">
                  {b.origin} · {b._count.products} Products
                </p>
                <h3 className="font-display text-2xl mt-0.5">{b.name}</h3>
                <p className="text-xs text-[#5C534A] mt-1">{b.description}</p>
              </div>
              <button type="button" onClick={() => deleteBrand(b.id, b.name)} className="text-[#A79B8B] hover:text-red-700 p-1">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>

            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-[#5C534A] mb-2">
                Sub-Brands ({b.subBrands.length})
              </p>
              <div className="flex flex-wrap gap-2">
                {b.subBrands.map((sb) => (
                  <span key={sb.id} className="inline-flex items-center gap-2 border border-[#E5DFD5] bg-[#FAF8F5] px-3 py-1.5 text-xs">
                    {sb.name}
                    <button type="button" onClick={() => deleteSubBrand(sb.id)} className="text-[#A79B8B] hover:text-red-700">
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
