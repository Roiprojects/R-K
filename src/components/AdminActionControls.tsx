"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

async function runAdminAction(action: string, payload: Record<string, unknown>) {
  const res = await fetch("/api/admin", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action, payload }),
  });
  return res;
}

export function AdminCreateProductForm({
  categories,
}: {
  categories: { id: string; name: string; fullPath: string }[];
}) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [sku, setSku] = useState("");
  const [priceDollars, setPriceDollars] = useState("450");
  const [categoryId, setCategoryId] = useState(categories[0]?.id || "");
  const [colorName, setColorName] = useState("Obsidian Black");
  const [size, setSize] = useState("One Size");
  const [stock, setStock] = useState("10");
  const [status, setStatus] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("Creating...");
    const res = await runAdminAction("CREATE_PRODUCT", {
      name,
      sku,
      priceDollars: Number(priceDollars),
      categoryId,
      colorName,
      size,
      stock: Number(stock),
      isNewArrival: true,
    });
    if (res.ok) {
      setStatus("Piece added to catalogue.");
      setName("");
      setSku("");
      router.refresh();
    } else {
      setStatus("Failed to create product (check SKU uniqueness).");
    }
  };

  return (
    <form onSubmit={submit} className="bg-white border border-[#E5DFD5] p-6 grid grid-cols-1 sm:grid-cols-4 gap-3">
      <input required placeholder="Product Name" value={name} onChange={(e) => setName(e.target.value)} className="border border-[#E5DFD5] px-3 py-2 text-xs sm:col-span-2" />
      <input required placeholder="SKU (e.g. RK-NEW-01)" value={sku} onChange={(e) => setSku(e.target.value)} className="border border-[#E5DFD5] px-3 py-2 text-xs" />
      <input required type="number" placeholder="Price ($)" value={priceDollars} onChange={(e) => setPriceDollars(e.target.value)} className="border border-[#E5DFD5] px-3 py-2 text-xs" />
      <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)} className="border border-[#E5DFD5] px-3 py-2 text-xs sm:col-span-2">
        {categories.map((c) => (
          <option key={c.id} value={c.id}>{c.fullPath}</option>
        ))}
      </select>
      <input placeholder="Colour" value={colorName} onChange={(e) => setColorName(e.target.value)} className="border border-[#E5DFD5] px-3 py-2 text-xs" />
      <input placeholder="Size / Stock" value={size} onChange={(e) => setSize(e.target.value)} className="border border-[#E5DFD5] px-3 py-2 text-xs" />
      <input type="number" placeholder="Stock" value={stock} onChange={(e) => setStock(e.target.value)} className="border border-[#E5DFD5] px-3 py-2 text-xs" />
      <button type="submit" className="sm:col-span-3 bg-[#0B0B0B] text-[#FAF8F5] py-2 text-xs uppercase tracking-[0.2em] hover:bg-[#302018]">
        Add Product to Catalogue
      </button>
      {status && <p className="sm:col-span-4 text-xs text-[#50382B]">{status}</p>}
    </form>
  );
}

export function AdminToggleProductButton({ id, isActive }: { id: string; isActive: boolean }) {
  const router = useRouter();
  return (
    <button
      type="button"
      onClick={async () => {
        await runAdminAction("TOGGLE_PRODUCT_ACTIVE", { id, isActive: !isActive });
        router.refresh();
      }}
      className="border border-[#E5DFD5] px-3 py-1 text-[11px] uppercase tracking-wider hover:border-[#B69A60]"
    >
      {isActive ? "Deactivate" : "Activate"}
    </button>
  );
}

export function AdminStockEditor({ variantId, initialStock }: { variantId: string; initialStock: number }) {
  const router = useRouter();
  const [val, setVal] = useState(String(initialStock));
  const [saved, setSaved] = useState(false);

  return (
    <div className="inline-flex items-center gap-2">
      <input
        type="number"
        min={0}
        value={val}
        onChange={(e) => {
          setVal(e.target.value);
          setSaved(false);
        }}
        className="w-20 border border-[#E5DFD5] px-2 py-1 text-xs"
      />
      <button
        type="button"
        onClick={async () => {
          await runAdminAction("UPDATE_STOCK", { variantId, stock: Number(val) });
          setSaved(true);
          router.refresh();
        }}
        className="bg-[#0B0B0B] text-[#FAF8F5] px-3 py-1 text-[10px] uppercase tracking-wider"
      >
        {saved ? "Saved" : "Save"}
      </button>
    </div>
  );
}

export function AdminOrderStatusControl({
  orderId,
  currentStatus,
  currentTracking,
}: {
  orderId: string;
  currentStatus: string;
  currentTracking: string | null;
}) {
  const router = useRouter();
  const [status, setStatus] = useState(currentStatus);
  const [tracking, setTracking] = useState(currentTracking || "");

  return (
    <div className="flex flex-wrap items-center gap-2">
      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="border border-[#E5DFD5] px-2.5 py-1 text-xs bg-white"
      >
        {["NEW", "PROCESSING", "PACKING", "SHIPPED", "DELIVERED", "CANCELLED"].map((s) => (
          <option key={s} value={s}>{s}</option>
        ))}
      </select>
      <input
        placeholder="Tracking #"
        value={tracking}
        onChange={(e) => setTracking(e.target.value)}
        className="border border-[#E5DFD5] px-2.5 py-1 text-xs w-36"
      />
      <button
        type="button"
        onClick={async () => {
          await runAdminAction("UPDATE_ORDER_STATUS", {
            orderId,
            status,
            trackingNumber: tracking,
          });
          router.refresh();
        }}
        className="bg-[#0B0B0B] text-[#FAF8F5] px-3 py-1 text-[10px] uppercase tracking-wider"
      >
        Update
      </button>
    </div>
  );
}

export function AdminRefundButton({ orderId, disabled }: { orderId: string; disabled: boolean }) {
  const router = useRouter();
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={async () => {
        if (!confirm("Process refund for this order?")) return;
        await runAdminAction("ISSUE_REFUND", { orderId, reason: "Admin refund issued" });
        router.refresh();
      }}
      className="border border-red-300 px-3 py-1 text-[10px] uppercase tracking-wider text-red-800 hover:bg-red-50 disabled:opacity-40"
    >
      {disabled ? "Refunded" : "Issue Refund"}
    </button>
  );
}

export function AdminCreateCouponForm() {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [description, setDescription] = useState("");
  const [discountType, setDiscountType] = useState("PERCENT");
  const [discountValue, setDiscountValue] = useState("15");

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        await runAdminAction("CREATE_COUPON", {
          code,
          description,
          discountType,
          discountValue: Number(discountValue),
          minOrderDollars: 0,
        });
        setCode("");
        setDescription("");
        router.refresh();
      }}
      className="bg-white border border-[#E5DFD5] p-6 grid grid-cols-1 sm:grid-cols-5 gap-3"
    >
      <input required placeholder="Code (e.g. PRIVATE15)" value={code} onChange={(e) => setCode(e.target.value)} className="border border-[#E5DFD5] px-3 py-2 text-xs uppercase" />
      <input required placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} className="border border-[#E5DFD5] px-3 py-2 text-xs sm:col-span-2" />
      <select value={discountType} onChange={(e) => setDiscountType(e.target.value)} className="border border-[#E5DFD5] px-3 py-2 text-xs">
        <option value="PERCENT">Percent (%)</option>
        <option value="FIXED">Fixed (cents)</option>
      </select>
      <input required type="number" value={discountValue} onChange={(e) => setDiscountValue(e.target.value)} className="border border-[#E5DFD5] px-3 py-2 text-xs" />
      <button type="submit" className="sm:col-span-5 bg-[#0B0B0B] text-[#FAF8F5] py-2.5 text-xs uppercase tracking-[0.2em]">
        Create Privilege Coupon
      </button>
    </form>
  );
}

export function AdminToggleCouponButton({ id, isActive }: { id: string; isActive: boolean }) {
  const router = useRouter();
  return (
    <button
      type="button"
      onClick={async () => {
        await runAdminAction("TOGGLE_COUPON", { id, isActive: !isActive });
        router.refresh();
      }}
      className="border border-[#E5DFD5] px-3 py-1 text-[11px] uppercase tracking-wider"
    >
      {isActive ? "Pause" : "Enable"}
    </button>
  );
}

export function AdminShippingRowEditor({
  id,
  rateCents,
  estimatedDays,
  isActive,
}: {
  id: string;
  rateCents: number;
  estimatedDays: string;
  isActive: boolean;
}) {
  const router = useRouter();
  const [rate, setRate] = useState(String(rateCents / 100));
  const [days, setDays] = useState(estimatedDays);
  const [active, setActive] = useState(isActive);

  return (
    <div className="flex flex-wrap items-center gap-2">
      <input type="number" value={rate} onChange={(e) => setRate(e.target.value)} className="w-20 border border-[#E5DFD5] px-2 py-1 text-xs" />
      <input value={days} onChange={(e) => setDays(e.target.value)} className="w-36 border border-[#E5DFD5] px-2 py-1 text-xs" />
      <label className="text-xs inline-flex items-center gap-1">
        <input type="checkbox" checked={active} onChange={(e) => setActive(e.target.checked)} /> Active
      </label>
      <button
        type="button"
        onClick={async () => {
          await runAdminAction("UPDATE_SHIPPING", {
            id,
            rateDollars: Number(rate),
            estimatedDays: days,
            isActive: active,
          });
          router.refresh();
        }}
        className="bg-[#0B0B0B] text-[#FAF8F5] px-3 py-1 text-[10px] uppercase tracking-wider"
      >
        Save
      </button>
    </div>
  );
}

export function AdminCmsPageEditor({
  id,
  initialTitle,
  initialContent,
  initialDraft,
}: {
  id: string;
  initialTitle: string;
  initialContent: string;
  initialDraft: boolean;
}) {
  const router = useRouter();
  const [title, setTitle] = useState(initialTitle);
  const [content, setContent] = useState(initialContent);
  const [isDraft, setIsDraft] = useState(initialDraft);
  const [saved, setSaved] = useState(false);

  return (
    <div className="space-y-3">
      <input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full border border-[#E5DFD5] px-3 py-2 text-sm font-medium" />
      <textarea rows={4} value={content} onChange={(e) => setContent(e.target.value)} className="w-full border border-[#E5DFD5] px-3 py-2 text-xs leading-relaxed" />
      <div className="flex items-center justify-between">
        <label className="text-xs inline-flex items-center gap-2">
          <input type="checkbox" checked={isDraft} onChange={(e) => setIsDraft(e.target.checked)} />
          Mark as Draft Policy
        </label>
        <button
          type="button"
          onClick={async () => {
            await runAdminAction("UPDATE_CMS_PAGE", { id, title, content, isDraft });
            setSaved(true);
            router.refresh();
          }}
          className="bg-[#0B0B0B] text-[#FAF8F5] px-4 py-1.5 text-[10px] uppercase tracking-[0.2em]"
        >
          {saved ? "Saved" : "Save CMS Page"}
        </button>
      </div>
    </div>
  );
}

export function AdminReviewModerationButtons({
  id,
  isApproved,
}: {
  id: string;
  isApproved: boolean;
}) {
  const router = useRouter();
  return (
    <button
      type="button"
      onClick={async () => {
        await runAdminAction("MODERATE_REVIEW", { id, isApproved: !isApproved });
        router.refresh();
      }}
      className="bg-[#0B0B0B] text-[#FAF8F5] px-3.5 py-1.5 text-[10px] uppercase tracking-[0.18em]"
    >
      {isApproved ? "Hide Review" : "Approve & Publish"}
    </button>
  );
}
