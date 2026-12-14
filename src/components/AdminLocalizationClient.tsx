"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Globe, Plus, Trash2, Check } from "lucide-react";
import { useLocaleStore } from "@/store/useLocaleStore";

interface RegionRow {
  id: string;
  countryCode: string;
  countryName: string;
  languageCode: string;
  languageLabel: string;
  currencyCode: string;
  currencySymbol: string;
  exchangeRate: number;
  isDefault: boolean;
  isActive: boolean;
}

export function AdminLocalizationClient({ regions }: { regions: RegionRow[] }) {
  const router = useRouter();
  const { activeCountryCode, setCountryCode, setRegions } = useLocaleStore();
  const [sampleUsd, setSampleUsd] = useState("890");
  const [notice, setNotice] = useState<string | null>(null);

  // Add new country form
  const [countryCode, setNewCode] = useState("");
  const [countryName, setNewName] = useState("");
  const [languageCode, setNewLangCode] = useState("en");
  const [languageLabel, setNewLangLabel] = useState("English");
  const [currencyCode, setNewCurrCode] = useState("");
  const [currencySymbol, setNewCurrSymbol] = useState("");
  const [exchangeRate, setNewRate] = useState("1");

  const syncStorefrontRegions = async () => {
    const res = await fetch("/api/regions");
    const data = await res.json();
    if (Array.isArray(data.regions)) setRegions(data.regions);
  };

  const handleAddRegion = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "CREATE_REGION",
        payload: {
          countryCode,
          countryName,
          languageCode,
          languageLabel,
          currencyCode,
          currencySymbol,
          exchangeRate: Number(exchangeRate),
        },
      }),
    });
    if (res.ok) {
      setNewCode("");
      setNewName("");
      setNewCurrCode("");
      setNewCurrSymbol("");
      setNewRate("1");
      setNotice(`Added ${countryName} (${currencyCode}) to live storefront regions.`);
      await syncStorefrontRegions();
      router.refresh();
    }
  };

  const sampleAmount = Number(sampleUsd) || 0;

  return (
    <div className="space-y-8">
      {/* Live Global Price Simulator */}
      <div className="bg-[#0B0B0B] text-[#FAF8F5] border border-[#D4BE8C]/35 p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Globe className="h-5 w-5 text-[#D4BE8C]" />
            <div>
              <h2 className="font-display text-2xl">Live Multi-Currency Price Preview</h2>
              <p className="text-xs text-[#A79B8B]">
                Enter any base USD price below to inspect real-time conversion across all
                active countries. Click any country pill to preview it live on the storefront.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs uppercase tracking-wider text-[#D4BE8C]">Base USD $</span>
            <input
              type="number"
              value={sampleUsd}
              onChange={(e) => setSampleUsd(e.target.value)}
              className="w-28 border border-[#D4BE8C]/40 bg-[#191919] px-3 py-2 text-sm text-[#FAF8F5]"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-2">
          {regions
            .filter((r) => r.isActive)
            .map((r) => {
              const converted = Math.round(sampleAmount * r.exchangeRate);
              const isSelected = activeCountryCode === r.countryCode;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => {
                    setCountryCode(r.countryCode);
                    setNotice(
                      `Storefront switched to ${r.countryName} (${r.currencyCode} ${r.currencySymbol}).`
                    );
                  }}
                  className={`border p-3 text-left transition-colors ${
                    isSelected
                      ? "border-[#D4BE8C] bg-[#D4BE8C]/15"
                      : "border-[#FAF8F5]/15 hover:border-[#D4BE8C]/60"
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-[#D4BE8C]">
                    <span>{r.countryCode} · {r.currencyCode}</span>
                    {isSelected && <Check className="h-3 w-3" />}
                  </div>
                  <p className="font-display text-xl text-[#FAF8F5] mt-1">
                    {r.currencySymbol}
                    {converted.toLocaleString()}
                  </p>
                  <p className="text-[10px] text-[#A79B8B] truncate">{r.countryName}</p>
                </button>
              );
            })}
        </div>
      </div>

      {notice && (
        <div className="border border-[#B69A60]/45 bg-[#F3F0E9] px-4 py-3 text-xs text-[#50382B]">
          {notice}
        </div>
      )}

      {/* Add New Country / Region */}
      <form onSubmit={handleAddRegion} className="bg-white border border-[#E5DFD5] p-6 space-y-4">
        <h2 className="font-display text-xl">Add New Country / Language / Currency</h2>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <input required placeholder="Country Code (e.g. SG, CH)" value={countryCode} onChange={(e) => setNewCode(e.target.value)} className="border border-[#E5DFD5] px-3 py-2 text-xs uppercase" />
          <input required placeholder="Country Name (e.g. Singapore)" value={countryName} onChange={(e) => setNewName(e.target.value)} className="border border-[#E5DFD5] px-3 py-2 text-xs" />
          <input required placeholder="Language Code (en, fr, hi, ar...)" value={languageCode} onChange={(e) => setNewLangCode(e.target.value)} className="border border-[#E5DFD5] px-3 py-2 text-xs" />
          <input required placeholder="Language Label (e.g. English)" value={languageLabel} onChange={(e) => setNewLangLabel(e.target.value)} className="border border-[#E5DFD5] px-3 py-2 text-xs" />
          <input required placeholder="Currency Code (e.g. SGD)" value={currencyCode} onChange={(e) => setNewCurrCode(e.target.value)} className="border border-[#E5DFD5] px-3 py-2 text-xs uppercase" />
          <input required placeholder="Symbol (e.g. S$)" value={currencySymbol} onChange={(e) => setNewCurrSymbol(e.target.value)} className="border border-[#E5DFD5] px-3 py-2 text-xs" />
          <input required type="number" step="0.01" placeholder="Rate per 1 USD (e.g. 1.35)" value={exchangeRate} onChange={(e) => setNewRate(e.target.value)} className="border border-[#E5DFD5] px-3 py-2 text-xs" />
          <button type="submit" className="inline-flex items-center justify-center gap-2 bg-[#0B0B0B] px-4 py-2 text-xs uppercase tracking-[0.2em] text-[#D4BE8C]">
            <Plus className="h-3.5 w-3.5" /> Add Region
          </button>
        </div>
      </form>

      {/* Editable Global Regions Table */}
      <div className="bg-white border border-[#E5DFD5] overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-[#E5DFD5] bg-[#FAF8F5] uppercase tracking-[0.15em] text-[#5C534A]">
              <th className="p-3.5">Country</th>
              <th className="p-3.5">Language</th>
              <th className="p-3.5">Currency</th>
              <th className="p-3.5">Exchange Rate (1 USD =)</th>
              <th className="p-3.5">Active</th>
              <th className="p-3.5">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5DFD5]">
            {regions.map((r) => (
              <RegionEditableRow
                key={r.id}
                region={r}
                onSaved={async (msg) => {
                  setNotice(msg);
                  await syncStorefrontRegions();
                  router.refresh();
                }}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function RegionEditableRow({
  region,
  onSaved,
}: {
  region: RegionRow;
  onSaved: (msg: string) => Promise<void>;
}) {
  const [langLabel, setLangLabel] = useState(region.languageLabel);
  const [currCode, setCurrCode] = useState(region.currencyCode);
  const [currSym, setCurrSym] = useState(region.currencySymbol);
  const [rate, setRate] = useState(String(region.exchangeRate));
  const [active, setActive] = useState(region.isActive);

  const save = async () => {
    await fetch("/api/admin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "UPDATE_REGION",
        payload: {
          id: region.id,
          languageLabel: langLabel,
          currencyCode: currCode,
          currencySymbol: currSym,
          exchangeRate: Number(rate),
          isActive: active,
        },
      }),
    });
    await onSaved(`Updated ${region.countryName} (${currCode} @ ${rate}).`);
  };

  const remove = async () => {
    if (!confirm(`Remove ${region.countryName}?`)) return;
    await fetch("/api/admin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "DELETE_REGION", payload: { id: region.id } }),
    });
    await onSaved(`Removed ${region.countryName}.`);
  };

  return (
    <tr>
      <td className="p-3.5 font-medium">
        {region.countryName} <span className="font-mono text-[#B69A60]">({region.countryCode})</span>
      </td>
      <td className="p-3.5">
        <input value={langLabel} onChange={(e) => setLangLabel(e.target.value)} className="border border-[#E5DFD5] px-2 py-1 text-xs w-36" />
      </td>
      <td className="p-3.5">
        <div className="flex gap-1.5">
          <input value={currSym} onChange={(e) => setCurrSym(e.target.value)} className="border border-[#E5DFD5] px-2 py-1 text-xs w-12" />
          <input value={currCode} onChange={(e) => setCurrCode(e.target.value)} className="border border-[#E5DFD5] px-2 py-1 text-xs w-16 uppercase font-mono" />
        </div>
      </td>
      <td className="p-3.5">
        <input type="number" step="0.01" value={rate} onChange={(e) => setRate(e.target.value)} className="border border-[#E5DFD5] px-2 py-1 text-xs w-24 font-mono" />
      </td>
      <td className="p-3.5">
        <input type="checkbox" checked={active} onChange={(e) => setActive(e.target.checked)} />
      </td>
      <td className="p-3.5">
        <div className="flex items-center gap-2">
          <button type="button" onClick={save} className="bg-[#0B0B0B] text-[#FAF8F5] px-3 py-1 text-[10px] uppercase tracking-wider">
            Save
          </button>
          {!region.isDefault && (
            <button type="button" onClick={remove} className="text-[#A79B8B] hover:text-red-700 p-1">
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </td>
    </tr>
  );
}
