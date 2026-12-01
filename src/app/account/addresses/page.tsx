"use client";

import React, { useState, useEffect } from "react";
import { Trash2 } from "lucide-react";

interface AddressItem {
  id: string;
  label: string;
  fullName: string;
  line1: string;
  line2: string | null;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone: string;
  isDefault: boolean;
}

export default function AccountAddressesPage() {
  const [addresses, setAddresses] = useState<AddressItem[]>([]);
  const [form, setForm] = useState({
    label: "Home",
    fullName: "",
    line1: "",
    line2: "",
    city: "",
    state: "",
    postalCode: "",
    country: "United States",
    phone: "",
    isDefault: true,
  });

  const load = () => {
    fetch("/api/account/addresses")
      .then((r) => r.json())
      .then((d) => setAddresses(d.addresses || []));
  };

  useEffect(() => {
    load();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/account/addresses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (res.ok) {
      setForm({
        label: "Residence",
        fullName: "",
        line1: "",
        line2: "",
        city: "",
        state: "",
        postalCode: "",
        country: "United States",
        phone: "",
        isDefault: false,
      });
      load();
    }
  };

  const handleDelete = async (id: string) => {
    await fetch(`/api/account/addresses?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    load();
  };

  return (
    <div className="space-y-8">
      <div className="bg-white border border-[#E5DFD5] p-6 sm:p-8">
        <h2 className="font-display text-2xl border-b border-[#E5DFD5] pb-4 mb-6">
          Saved Addresses
        </h2>
        {addresses.length === 0 ? (
          <p className="text-sm text-[#5C534A]">No saved addresses yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {addresses.map((addr) => (
              <div key={addr.id} className="border border-[#E5DFD5] p-5 flex justify-between gap-4">
                <div className="text-sm space-y-1">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#B69A60]">
                    {addr.label} {addr.isDefault && "· Default"}
                  </p>
                  <p className="font-medium">{addr.fullName}</p>
                  <p className="text-[#5C534A]">{addr.line1}</p>
                  {addr.line2 && <p className="text-[#5C534A]">{addr.line2}</p>}
                  <p className="text-[#5C534A]">
                    {addr.city}, {addr.state} {addr.postalCode}
                  </p>
                  <p className="text-[#5C534A]">{addr.country} &middot; {addr.phone}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete(addr.id)}
                  aria-label="Delete address"
                  className="text-[#A79B8B] hover:text-red-700 self-start p-1"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-white border border-[#E5DFD5] p-6 sm:p-8">
        <h3 className="font-display text-2xl mb-5">Add New Address</h3>
        <form onSubmit={handleAdd} className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
          <input
            required
            placeholder="Label (e.g. Home, Office)"
            value={form.label}
            onChange={(e) => setForm({ ...form, label: e.target.value })}
            className="border border-[#E5DFD5] px-3.5 py-2.5 text-sm"
          />
          <input
            required
            placeholder="Full Name"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            className="border border-[#E5DFD5] px-3.5 py-2.5 text-sm"
          />
          <input
            required
            placeholder="Address Line 1"
            value={form.line1}
            onChange={(e) => setForm({ ...form, line1: e.target.value })}
            className="sm:col-span-2 border border-[#E5DFD5] px-3.5 py-2.5 text-sm"
          />
          <input
            placeholder="Apartment / Suite (Optional)"
            value={form.line2}
            onChange={(e) => setForm({ ...form, line2: e.target.value })}
            className="sm:col-span-2 border border-[#E5DFD5] px-3.5 py-2.5 text-sm"
          />
          <input
            required
            placeholder="City"
            value={form.city}
            onChange={(e) => setForm({ ...form, city: e.target.value })}
            className="border border-[#E5DFD5] px-3.5 py-2.5 text-sm"
          />
          <input
            required
            placeholder="State / Region"
            value={form.state}
            onChange={(e) => setForm({ ...form, state: e.target.value })}
            className="border border-[#E5DFD5] px-3.5 py-2.5 text-sm"
          />
          <input
            required
            placeholder="Postal Code"
            value={form.postalCode}
            onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
            className="border border-[#E5DFD5] px-3.5 py-2.5 text-sm"
          />
          <input
            required
            placeholder="Phone Number"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="border border-[#E5DFD5] px-3.5 py-2.5 text-sm"
          />
          <button
            type="submit"
            className="sm:col-span-2 bg-[#0B0B0B] py-3.5 text-xs uppercase tracking-[0.22em] text-[#FAF8F5] hover:bg-[#302018]"
          >
            Save Address
          </button>
        </form>
      </div>
    </div>
  );
}
