"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  FolderTree,
  Award,
  Sliders,
  Globe,
  Boxes,
  ShoppingCart,
  Users,
  CreditCard,
  Truck,
  Tag,
  FileText,
  Star,
  BarChart3,
  ExternalLink,
  LogOut,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { RegionSelector } from "./RegionSelector";
import { cn } from "@/lib/currency";

const ADMIN_MODULES = [
  { href: "/admin", label: "01 · Dashboard", icon: LayoutDashboard },
  { href: "/admin/products", label: "02 · Products & Accessories", icon: Package },
  { href: "/admin/categories", label: "03 · Categories & Subcategories", icon: FolderTree },
  { href: "/admin/brands", label: "04 · Brands & Sub-Brands", icon: Award },
  { href: "/admin/attributes", label: "05 · Attributes & Filters", icon: Sliders },
  { href: "/admin/localization", label: "06 · Countries & Currencies", icon: Globe },
  { href: "/admin/inventory", label: "07 · Inventory", icon: Boxes },
  { href: "/admin/orders", label: "08 · Orders", icon: ShoppingCart },
  { href: "/admin/customers", label: "09 · Customers", icon: Users },
  { href: "/admin/payments", label: "10 · Payment Gateways", icon: CreditCard },
  { href: "/admin/shipping", label: "11 · Shipping", icon: Truck },
  { href: "/admin/promotions", label: "12 · Promotions", icon: Tag },
  { href: "/admin/cms", label: "13 · Website CMS", icon: FileText },
  { href: "/admin/reviews", label: "14 · Reviews", icon: Star },
  { href: "/admin/analytics", label: "15 · Reports & Analytics", icon: BarChart3 },
];

export function AdminSidebar({ adminEmail }: { adminEmail: string }) {
  const pathname = usePathname();
  const router = useRouter();

  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin-login");
    router.refresh();
  };

  return (
    <aside className="w-full lg:w-72 shrink-0 bg-[#0B0B0B] text-[#FAF8F5] flex flex-col border-r border-[#D4BE8C]/20">
      <div className="p-6 border-b border-[#FAF8F5]/10">
        <Link href="/admin">
          <BrandLogo variant="light" size="sm" />
        </Link>
        <p className="mt-2 text-[10px] uppercase tracking-[0.22em] text-[#D4BE8C]">
          Master Backend Portal
        </p>
        <p className="text-[11px] text-[#A79B8B] truncate mt-0.5">{adminEmail}</p>
        <div className="mt-4 pt-3 border-t border-[#FAF8F5]/10">
          <p className="text-[9px] uppercase tracking-[0.2em] text-[#A79B8B] mb-1.5">
            Active Country &amp; Currency
          </p>
          <RegionSelector isDarkHeader={true} align="left" />
        </div>
      </div>

      <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
        {ADMIN_MODULES.map((m) => {
          const active =
            m.href === "/admin" ? pathname === "/admin" : pathname?.startsWith(m.href);
          return (
            <Link
              key={m.href}
              href={m.href}
              className={cn(
                "flex items-center gap-3 px-3.5 py-2.5 text-xs tracking-wide transition-colors",
                active
                  ? "bg-[#191919] text-[#D4BE8C] border-l-2 border-[#D4BE8C]"
                  : "text-[#FAF8F5]/70 hover:bg-[#191919]/60 hover:text-[#FAF8F5]"
              )}
            >
              <m.icon className="h-4 w-4 shrink-0 stroke-[1.5]" />
              <span>{m.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-[#FAF8F5]/10 space-y-2 text-xs">
        <Link
          href="/"
          className="flex items-center gap-2 px-3 py-2 text-[#D4BE8C] hover:text-[#FAF8F5]"
        >
          <ExternalLink className="h-3.5 w-3.5" /> View Live Storefront
        </Link>
        <button
          type="button"
          onClick={logout}
          className="w-full flex items-center gap-2 px-3 py-2 text-[#A79B8B] hover:text-red-400"
        >
          <LogOut className="h-3.5 w-3.5" /> Sign Out
        </button>
      </div>
    </aside>
  );
}
