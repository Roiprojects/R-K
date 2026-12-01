"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { User, Package, Heart, MapPin, RotateCcw, LayoutDashboard, LogOut } from "lucide-react";
import { cn } from "@/lib/currency";

const ACCOUNT_LINKS = [
  { href: "/account", label: "Dashboard", icon: LayoutDashboard },
  { href: "/account/profile", label: "My Profile", icon: User },
  { href: "/account/orders", label: "My Orders", icon: Package },
  { href: "/account/wishlist", label: "My Wishlist", icon: Heart },
  { href: "/account/addresses", label: "Address Book", icon: MapPin },
  { href: "/account/returns", label: "Returns", icon: RotateCcw },
];

export function AccountShell({
  userName,
  userEmail,
  children,
}: {
  userName: string;
  userEmail: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  };

  return (
    <div className="bg-[#FAF8F5] pt-28 sm:pt-32 pb-24 min-h-screen">
      <div className="border-b border-[#E5DFD5] bg-white py-10">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
          <p className="eyebrow text-[#B69A60]">Client Concierge</p>
          <h1 className="heading-section mt-1 text-[#191511]">Welcome, {userName}</h1>
          <p className="text-xs text-[#5C534A] mt-1">{userEmail}</p>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Sidebar */}
          <aside className="lg:col-span-3 bg-white border border-[#E5DFD5] p-4 space-y-1">
            {ACCOUNT_LINKS.map((item) => {
              const active =
                item.href === "/account"
                  ? pathname === "/account"
                  : pathname?.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 text-xs uppercase tracking-[0.18em] transition-colors",
                    active
                      ? "bg-[#0B0B0B] text-[#D4BE8C]"
                      : "text-[#5C534A] hover:bg-[#FAF8F5] hover:text-[#191511]"
                  )}
                >
                  <item.icon className="h-4 w-4 shrink-0 stroke-[1.5]" />
                  {item.label}
                </Link>
              );
            })}
            <button
              type="button"
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 text-xs uppercase tracking-[0.18em] text-[#5C534A] hover:bg-red-50 hover:text-red-800 transition-colors border-t border-[#E5DFD5] mt-2 pt-3"
            >
              <LogOut className="h-4 w-4 shrink-0 stroke-[1.5]" />
              Logout
            </button>
          </aside>

          {/* Content */}
          <div className="lg:col-span-9">{children}</div>
        </div>
      </div>
    </div>
  );
}
