"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2 } from "lucide-react";

interface AttrItem {
  id: string;
  type: "COLOR" | "SIZE" | "MATERIAL" | "SPEC_KEY";
  name: string;
  value: string;
  departmentSlug: string;
}

export function AdminAttributesClient({ attributes }: { attributes: AttrItem[] }) {
  const router = useRouter();
  const [type, setType] = useState<"COLOR" | "SIZE" | "MATERIAL" | "SPEC_KEY">("COLOR");
  const [name, setName] = useState("");
  const [value, setValue] = useState("#B69A60");
  const [departmentSlug, setDepartmentSlug] = useState("all");

  const addAttr = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch("/api/admin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "CREATE_ATTRIBUTE",
        payload: {
          type,
          name,
          value: type === "COLOR" ? value : name,
          departmentSlug,
        },
      }),
    });
    setName("");
    router.refresh();
  };

  const delAttr = async (id: string) => {
    await fetch("/api/admin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "DELETE_ATTRIBUTE", payload: { id } }),
    });
    router.refresh();
  };

  const groups: { key: AttrItem["type"]; label: string }[] = [
    { key: "COLOR", label: "Color Filter Swatches" },
    { key: "SIZE", label: "Size & Dimension Attributes" },
    { key: "MATERIAL", label: "Material Attributes" },
    { key: "SPEC_KEY", label: "Specification Field Keys" },
  ];

  return (
    <div className="space-y-8">
      <form onSubmit={addAttr} className="bg-white border border-[#E5DFD5] p-6 grid grid-cols-1 sm:grid-cols-5 gap-3 items-end">
        <div>
          <label className="block text-[10px] uppercase tracking-wider text-[#5C534A] mb-1">
            Attribute Type
          </label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value as AttrItem["type"])}
            className="w-full border border-[#E5DFD5] px-3 py-2 text-xs bg-white"
          >
            <option value="COLOR">Color Swatch</option>
            <option value="SIZE">Size / Dimension</option>
            <option value="MATERIAL">Material</option>
            <option value="SPEC_KEY">Specification Key</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label className="block text-[10px] uppercase tracking-wider text-[#5C534A] mb-1">
            Attribute Label *
          </label>
          <input
            required
            placeholder={type === "COLOR" ? "e.g. Royal Burgundy" : "e.g. XXL or Italian Suede"}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-[#E5DFD5] px-3 py-2 text-xs"
          />
        </div>

        {type === "COLOR" ? (
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-[#5C534A] mb-1">
              Hex Swatch
            </label>
            <div className="flex items-center gap-2">
              <input type="color" value={value} onChange={(e) => setValue(e.target.value)} className="h-8 w-10 border border-[#E5DFD5]" />
              <input value={value} onChange={(e) => setValue(e.target.value)} className="w-full border border-[#E5DFD5] px-2 py-2 text-xs font-mono" />
            </div>
          </div>
        ) : (
          <div>
            <label className="block text-[10px] uppercase tracking-wider text-[#5C534A] mb-1">
              Department Scope
            </label>
            <select value={departmentSlug} onChange={(e) => setDepartmentSlug(e.target.value)} className="w-full border border-[#E5DFD5] px-3 py-2 text-xs bg-white">
              <option value="all">All Departments</option>
              <option value="clothing">Clothing</option>
              <option value="footwear">Footwear</option>
              <option value="leather-goods">Leather Goods</option>
              <option value="textiles">Textiles</option>
              <option value="accessories">Accessories</option>
            </select>
          </div>
        )}

        <button type="submit" className="inline-flex items-center justify-center gap-2 bg-[#0B0B0B] px-4 py-2.5 text-xs uppercase tracking-[0.2em] text-[#D4BE8C]">
          <Plus className="h-3.5 w-3.5" /> Add
        </button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {groups.map((g) => {
          const items = attributes.filter((a) => a.type === g.key);
          return (
            <div key={g.key} className="bg-white border border-[#E5DFD5] p-6 space-y-4">
              <h2 className="font-display text-xl border-b border-[#E5DFD5] pb-3">
                {g.label} ({items.length})
              </h2>
              <div className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <span
                    key={item.id}
                    className="inline-flex items-center gap-2 border border-[#E5DFD5] bg-[#FAF8F5] px-3 py-1.5 text-xs"
                  >
                    {item.type === "COLOR" && (
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-black/20"
                        style={{ backgroundColor: item.value }}
                      />
                    )}
                    <span>{item.name}</span>
                    {item.departmentSlug !== "all" && (
                      <span className="text-[10px] uppercase text-[#B69A60]">
                        ({item.departmentSlug})
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => delAttr(item.id)}
                      className="text-[#A79B8B] hover:text-red-700"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
