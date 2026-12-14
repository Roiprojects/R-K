"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2 } from "lucide-react";

interface FlatCat {
  id: string;
  name: string;
  fullPath: string;
  level: number;
}

export function AdminCategoriesClient({ allCategories }: { allCategories: FlatCat[] }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [parentId, setParentId] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<string | null>(null);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("Creating...");
    const res = await fetch("/api/admin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "CREATE_CATEGORY",
        payload: { name, parentId: parentId || null, description },
      }),
    });
    if (res.ok) {
      setName("");
      setDescription("");
      setStatus("Category / Sub-Category added cleanly.");
      router.refresh();
    } else {
      setStatus("Failed to add category.");
    }
  };

  return (
    <form onSubmit={handleAdd} className="bg-white border border-[#E5DFD5] p-6 space-y-4">
      <h2 className="font-display text-xl">Add New Category / Sub-Category</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <input
          required
          placeholder="Category or Sub-Category Name *"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border border-[#E5DFD5] px-3 py-2 text-xs"
        />
        <select
          value={parentId}
          onChange={(e) => setParentId(e.target.value)}
          className="border border-[#E5DFD5] px-3 py-2 text-xs bg-white"
        >
          <option value="">— Top-Level Department —</option>
          {allCategories
            .filter((c) => c.level < 2)
            .map((c) => (
              <option key={c.id} value={c.id}>
                Under: {c.fullPath}
              </option>
            ))}
        </select>
        <input
          placeholder="Short description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="border border-[#E5DFD5] px-3 py-2 text-xs"
        />
      </div>
      <div className="flex items-center justify-between">
        {status ? <p className="text-xs text-[#50382B]">{status}</p> : <span />}
        <button
          type="submit"
          className="inline-flex items-center gap-2 bg-[#0B0B0B] px-5 py-2.5 text-xs uppercase tracking-[0.2em] text-[#D4BE8C] hover:bg-[#302018]"
        >
          <Plus className="h-3.5 w-3.5" /> Add Category
        </button>
      </div>
    </form>
  );
}

export function AdminDeleteCategoryBtn({ id, name }: { id: string; name: string }) {
  const router = useRouter();
  return (
    <button
      type="button"
      onClick={async () => {
        if (!confirm(`Delete category "${name}"?`)) return;
        await fetch("/api/admin", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "DELETE_CATEGORY", payload: { id } }),
        });
        router.refresh();
      }}
      title={`Delete ${name}`}
      className="text-[#A79B8B] hover:text-red-700 ml-2"
    >
      <Trash2 className="h-3 w-3 inline" />
    </button>
  );
}
