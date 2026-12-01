"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  User,
  Heart,
  ShoppingBag,
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  ArrowRight,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { MEGA_MENU_DEPARTMENTS, DepartmentNav } from "@/lib/navigation";
import { useShopStore } from "@/store/useShopStore";
import { cn } from "@/lib/currency";

const ANNOUNCEMENTS = [
  { text: "New Collection: After Midnight", href: "/collections/after-midnight" },
  { text: "Complimentary Shipping on Orders Over $250", href: "/shipping" },
  { text: "Exclusive Member Privileges — Join R & K ATELIER", href: "/register" },
];

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isAdmin = pathname?.startsWith("/admin");

  const [scrolled, setScrolled] = useState(false);
  const [activeDept, setActiveDept] = useState<DepartmentNav | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpandedDept, setMobileExpandedDept] = useState<string | null>(null);
  const [announcementIdx, setAnnouncementIdx] = useState(0);
  const [mounted, setMounted] = useState(false);
  const closeTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { cart, wishlist, openCart, openSearch } = useShopStore();

  useEffect(() => {
    setMounted(true);
    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      setScrolled(y > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setActiveDept(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const timer = setInterval(() => {
      setAnnouncementIdx((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  if (isAdmin) return null;

  const cartCount = mounted ? cart.reduce((acc, item) => acc + item.quantity, 0) : 0;
  const wishlistCount = mounted ? wishlist.length : 0;

  // Transparent over hero on homepage until scrolled or mega-menu open; crisp white/obsidian on inner pages
  const useDarkHeader = isHome && !scrolled && !activeDept;

  const handleOpenDept = (dept: DepartmentNav) => {
    if (closeTimeout.current) clearTimeout(closeTimeout.current);
    setActiveDept(dept);
  };

  const handleScheduleClose = () => {
    closeTimeout.current = setTimeout(() => setActiveDept(null), 160);
  };

  const handleCancelClose = () => {
    if (closeTimeout.current) clearTimeout(closeTimeout.current);
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        useDarkHeader
          ? "bg-gradient-to-b from-[#0B0B0B]/85 via-[#0B0B0B]/45 to-transparent text-[#FAF8F5]"
          : "bg-[#FAF8F5]/95 backdrop-blur-md text-[#191511] border-b border-[#E5DFD5]"
      )}
    >
      {/* Announcement Bar */}
      <div className="bg-[#0B0B0B] text-[#FAF8F5] border-b border-[#D4BE8C]/15">
        <div className="mx-auto flex h-8 max-w-[1440px] items-center justify-between px-4 sm:px-8">
          <button
            type="button"
            onClick={() =>
              setAnnouncementIdx((prev) => (prev - 1 + ANNOUNCEMENTS.length) % ANNOUNCEMENTS.length)
            }
            aria-label="Previous announcement"
            className="p-1 text-[#A79B8B] hover:text-[#D4BE8C] transition-colors"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>

          <Link
            href={ANNOUNCEMENTS[announcementIdx].href}
            className="text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#D4BE8C] hover:text-[#FAF8F5] transition-colors text-center truncate px-2"
          >
            {ANNOUNCEMENTS[announcementIdx].text}
          </Link>

          <button
            type="button"
            onClick={() => setAnnouncementIdx((prev) => (prev + 1) % ANNOUNCEMENTS.length)}
            aria-label="Next announcement"
            className="p-1 text-[#A79B8B] hover:text-[#D4BE8C] transition-colors"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="mx-auto flex h-16 sm:h-[72px] max-w-[1440px] items-center justify-between gap-2 px-3 sm:px-6 xl:px-8">
        {/* Mobile Menu Trigger */}
        <div className="flex items-center gap-1 sm:gap-2 lg:hidden shrink-0">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            className="p-2 -ml-1 hover:text-[#B69A60] transition-colors"
          >
            <Menu className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={openSearch}
            aria-label="Search"
            className="p-2 hover:text-[#B69A60] transition-colors"
          >
            <Search className="h-4 w-4" />
          </button>
        </div>

        {/* Brand Identity */}
        <Link href="/" aria-label="R & K ATELIER Home" className="shrink-0">
          <span className="sm:hidden">
            <BrandLogo variant={useDarkHeader ? "light" : "dark"} size="sm" showWordmark={false} />
          </span>
          <span className="hidden sm:inline-flex">
            <BrandLogo variant={useDarkHeader ? "light" : "dark"} size="sm" />
          </span>
        </Link>

        {/* Primary Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-4 xl:gap-7 shrink-0"
          onMouseLeave={handleScheduleClose}
        >
          <Link
            href="/shop/new-arrivals"
            onMouseEnter={() => setActiveDept(null)}
            className="nav-link-underline whitespace-nowrap text-[10.5px] xl:text-[11px] uppercase tracking-[0.14em] xl:tracking-[0.2em] font-medium py-2"
          >
            NEW ARRIVALS
          </Link>

          {MEGA_MENU_DEPARTMENTS.map((dept) => (
            <div
              key={dept.slug}
              className="relative shrink-0"
              onMouseEnter={() => handleOpenDept(dept)}
            >
              <Link
                href={dept.href}
                className={cn(
                  "nav-link-underline whitespace-nowrap inline-flex items-center gap-1 text-[10.5px] xl:text-[11px] uppercase tracking-[0.14em] xl:tracking-[0.2em] font-medium py-2 transition-colors",
                  activeDept?.slug === dept.slug && "text-[#B69A60]"
                )}
              >
                {dept.name}
                <ChevronDown
                  className={cn(
                    "h-3 w-3 opacity-60 transition-transform duration-200",
                    activeDept?.slug === dept.slug && "rotate-180 opacity-100"
                  )}
                />
              </Link>
            </div>
          ))}

          <Link
            href="/collections"
            onMouseEnter={() => setActiveDept(null)}
            className="nav-link-underline whitespace-nowrap text-[10.5px] xl:text-[11px] uppercase tracking-[0.14em] xl:tracking-[0.2em] font-medium py-2"
          >
            COLLECTIONS
          </Link>
        </nav>

        {/* Header Utility Navigation */}
        <div className="flex items-center gap-1 sm:gap-2 xl:gap-3 shrink-0">
          <button
            type="button"
            onClick={openSearch}
            aria-label="Search catalogue"
            className="hidden lg:inline-flex p-2 hover:text-[#B69A60] transition-colors"
          >
            <Search className="h-[18px] w-[18px] stroke-[1.5]" />
          </button>

          <Link
            href="/account"
            aria-label="My Account"
            className="p-2 hover:text-[#B69A60] transition-colors"
          >
            <User className="h-[18px] w-[18px] stroke-[1.5]" />
          </Link>

          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="relative p-2 hover:text-[#B69A60] transition-colors"
          >
            <Heart className="h-[18px] w-[18px] stroke-[1.5]" />
            {wishlistCount > 0 && (
              <span className="absolute top-0.5 right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#B69A60] px-1 text-[9px] font-semibold text-[#0B0B0B]">
                {wishlistCount}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={openCart}
            aria-label="Shopping bag"
            className="relative p-2 hover:text-[#B69A60] transition-colors"
          >
            <ShoppingBag className="h-[18px] w-[18px] stroke-[1.5]" />
            {cartCount > 0 && (
              <span className="absolute top-0.5 right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#B69A60] px-1 text-[9px] font-semibold text-[#0B0B0B]">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Desktop Full-Width Mega Menu */}
      <AnimatePresence>
        {activeDept && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={handleCancelClose}
            onMouseLeave={handleScheduleClose}
            className="hidden lg:block border-t border-[#E5DFD5] bg-[#FAF8F5] text-[#191511] shadow-xl"
          >
            <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-8 px-8 py-10">
              {/* Subcategory Columns */}
              <div className="col-span-8 grid grid-cols-4 gap-8">
                {activeDept.groups.map((group) => (
                  <div key={group.slug}>
                    <Link
                      href={`/category/${activeDept.slug}/${group.slug}`}
                      className="block text-[11px] uppercase tracking-[0.22em] font-semibold text-[#B69A60] mb-4 hover:text-[#191511] transition-colors"
                    >
                      {group.name}
                    </Link>
                    <ul className="space-y-2.5">
                      {group.items.map((item) => (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            className="text-sm text-[#5C534A] hover:text-[#191511] hover:translate-x-0.5 inline-block transition-all duration-200"
                          >
                            {item.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Editorial Preview Card */}
              <div className="col-span-4 border-l border-[#E5DFD5] pl-8">
                <Link href={activeDept.href} className="group block">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#191919]">
                    <Image
                      src={activeDept.editorialImage}
                      alt={activeDept.name}
                      fill
                      sizes="400px"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.22em] text-[#B69A60]">
                        Explore {activeDept.name}
                      </p>
                      <p className="mt-1 text-xs text-[#5C534A]">
                        {activeDept.editorialCaption}
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-[#191511] transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Accessible Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-[#0B0B0B]/60 backdrop-blur-xs lg:hidden"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Mobile navigation"
              className="fixed inset-y-0 left-0 z-50 flex w-full max-w-sm flex-col bg-[#FAF8F5] text-[#191511] shadow-2xl lg:hidden"
            >
              <div className="flex items-center justify-between border-b border-[#E5DFD5] px-5 py-4">
                <BrandLogo variant="dark" size="sm" />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="p-2 text-[#191511] hover:text-[#B69A60]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-6 space-y-2">
                <Link
                  href="/shop/new-arrivals"
                  className="block py-3 text-xs uppercase tracking-[0.22em] font-medium border-b border-[#E5DFD5]"
                >
                  New Arrivals
                </Link>

                {MEGA_MENU_DEPARTMENTS.map((dept) => {
                  const expanded = mobileExpandedDept === dept.slug;
                  return (
                    <div key={dept.slug} className="border-b border-[#E5DFD5]">
                      <div className="flex items-center justify-between py-3">
                        <Link
                          href={dept.href}
                          className="text-xs uppercase tracking-[0.22em] font-medium"
                        >
                          {dept.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() =>
                            setMobileExpandedDept(expanded ? null : dept.slug)
                          }
                          aria-expanded={expanded}
                          aria-label={`Toggle ${dept.name} subcategories`}
                          className="p-2 -mr-2 text-[#5C534A]"
                        >
                          <ChevronDown
                            className={cn(
                              "h-4 w-4 transition-transform duration-200",
                              expanded && "rotate-180 text-[#B69A60]"
                            )}
                          />
                        </button>
                      </div>

                      {expanded && (
                        <div className="pb-4 pl-3 space-y-4">
                          {dept.groups.map((group) => (
                            <div key={group.slug}>
                              <Link
                                href={`/category/${dept.slug}/${group.slug}`}
                                className="block text-[10px] uppercase tracking-[0.22em] font-semibold text-[#B69A60] mb-2"
                              >
                                {group.name}
                              </Link>
                              <ul className="space-y-1.5 pl-2">
                                {group.items.map((item) => (
                                  <li key={item.href}>
                                    <Link
                                      href={item.href}
                                      className="block py-1 text-sm text-[#5C534A] hover:text-[#191511]"
                                    >
                                      {item.name}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}

                <Link
                  href="/collections"
                  className="block py-3 text-xs uppercase tracking-[0.22em] font-medium border-b border-[#E5DFD5]"
                >
                  Collections
                </Link>
                <Link
                  href="/shop/bestsellers"
                  className="block py-3 text-xs uppercase tracking-[0.22em] font-medium border-b border-[#E5DFD5]"
                >
                  Bestsellers
                </Link>

                <div className="pt-6 space-y-3 text-xs uppercase tracking-[0.18em] text-[#5C534A]">
                  <Link href="/about" className="block hover:text-[#191511]">
                    Our Story
                  </Link>
                  <Link href="/craftsmanship" className="block hover:text-[#191511]">
                    Craftsmanship
                  </Link>
                  <Link href="/track-order" className="block hover:text-[#191511]">
                    Track Order
                  </Link>
                  <Link href="/contact" className="block hover:text-[#191511]">
                    Contact Concierge
                  </Link>
                </div>
              </div>

              <div className="border-t border-[#E5DFD5] bg-white px-5 py-4 flex items-center justify-between text-xs uppercase tracking-[0.18em]">
                <Link href="/account" className="flex items-center gap-2 hover:text-[#B69A60]">
                  <User className="h-4 w-4" /> My Account
                </Link>
                <Link href="/wishlist" className="flex items-center gap-2 hover:text-[#B69A60]">
                  <Heart className="h-4 w-4" /> Wishlist ({wishlistCount})
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
