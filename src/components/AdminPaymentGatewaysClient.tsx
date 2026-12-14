"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck } from "lucide-react";

interface GatewayRow {
  id: string;
  code: string;
  name: string;
  mode: "SANDBOX" | "LIVE";
  isActive: boolean;
  publicKey: string;
  secretKeyMasked: string;
  webhookSecretMasked: string;
  supportedCurrencies: string;
  description: string;
}

export function AdminPaymentGatewaysClient({ gateways }: { gateways: GatewayRow[] }) {
  const router = useRouter();
  const [notice, setNotice] = useState<string | null>(null);

  return (
    <div className="space-y-5">
      {notice && (
        <div className="border border-[#B69A60]/45 bg-[#F3F0E9] px-4 py-3 text-xs text-[#50382B]">
          {notice}
        </div>
      )}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {gateways.map((gw) => (
          <GatewayCard
            key={gw.id}
            gateway={gw}
            onSaved={(msg) => {
              setNotice(msg);
              router.refresh();
            }}
          />
        ))}
      </div>
    </div>
  );
}

function GatewayCard({
  gateway,
  onSaved,
}: {
  gateway: GatewayRow;
  onSaved: (msg: string) => void;
}) {
  const [mode, setMode] = useState<"SANDBOX" | "LIVE">(gateway.mode);
  const [isActive, setIsActive] = useState(gateway.isActive);
  const [publicKey, setPublicKey] = useState(gateway.publicKey);
  const [secretKeyMasked, setSecretKeyMasked] = useState(gateway.secretKeyMasked);
  const [webhookSecretMasked, setWebhookSecretMasked] = useState(gateway.webhookSecretMasked);
  const [supportedCurrencies, setSupportedCurrencies] = useState(gateway.supportedCurrencies);

  const save = async () => {
    await fetch("/api/admin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "UPDATE_PAYMENT_GATEWAY",
        payload: {
          id: gateway.id,
          mode,
          isActive,
          publicKey,
          secretKeyMasked,
          webhookSecretMasked,
          supportedCurrencies,
        },
      }),
    });
    onSaved(`Saved payment gateway configuration for ${gateway.name}.`);
  };

  return (
    <div className="bg-white border border-[#E5DFD5] p-6 space-y-4">
      <div className="flex items-start justify-between border-b border-[#E5DFD5] pb-3">
        <div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#B69A60] flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5" /> {gateway.code.toUpperCase()}
          </p>
          <h3 className="font-display text-xl mt-0.5">{gateway.name}</h3>
          <p className="text-xs text-[#5C534A] mt-0.5">{gateway.description}</p>
        </div>
        <label className="inline-flex items-center gap-2 text-xs font-medium">
          <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} />
          {isActive ? "Enabled" : "Disabled"}
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div>
          <label className="block text-[10px] uppercase tracking-wider text-[#5C534A] mb-1">
            Environment Mode
          </label>
          <select
            value={mode}
            onChange={(e) => setMode(e.target.value as "SANDBOX" | "LIVE")}
            className="w-full border border-[#E5DFD5] px-2.5 py-2 bg-white"
          >
            <option value="SANDBOX">SANDBOX (Testing)</option>
            <option value="LIVE">LIVE (Production)</option>
          </select>
        </div>
        <div>
          <label className="block text-[10px] uppercase tracking-wider text-[#5C534A] mb-1">
            Supported Currencies
          </label>
          <input value={supportedCurrencies} onChange={(e) => setSupportedCurrencies(e.target.value)} className="w-full border border-[#E5DFD5] px-2.5 py-2" />
        </div>
        <div>
          <label className="block text-[10px] uppercase tracking-wider text-[#5C534A] mb-1">
            Public Key / Key ID
          </label>
          <input value={publicKey} onChange={(e) => setPublicKey(e.target.value)} className="w-full border border-[#E5DFD5] px-2.5 py-2 font-mono" />
        </div>
        <div>
          <label className="block text-[10px] uppercase tracking-wider text-[#5C534A] mb-1">
            Secret Key
          </label>
          <input value={secretKeyMasked} onChange={(e) => setSecretKeyMasked(e.target.value)} className="w-full border border-[#E5DFD5] px-2.5 py-2 font-mono" />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-[10px] uppercase tracking-wider text-[#5C534A] mb-1">
            Webhook Signing Secret
          </label>
          <input value={webhookSecretMasked} onChange={(e) => setWebhookSecretMasked(e.target.value)} className="w-full border border-[#E5DFD5] px-2.5 py-2 font-mono" />
        </div>
      </div>

      <button
        type="button"
        onClick={save}
        className="bg-[#0B0B0B] text-[#D4BE8C] px-5 py-2 text-[11px] uppercase tracking-[0.2em] hover:bg-[#302018]"
      >
        Save Gateway Settings
      </button>
    </div>
  );
}
