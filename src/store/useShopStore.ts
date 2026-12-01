"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CartItemClient {
  productId: string;
  variantId: string;
  slug: string;
  name: string;
  image: string;
  colorName: string;
  size: string;
  priceCents: number;
  quantity: number;
  maxStock: number;
}

export interface WishlistItemClient {
  productId: string;
  slug: string;
  name: string;
  image: string;
  priceCents: number;
  subtitle?: string | null;
  defaultVariantId?: string;
  defaultColorName?: string;
  defaultSize?: string;
  defaultStock?: number;
}

interface ShopStore {
  cart: CartItemClient[];
  wishlist: WishlistItemClient[];
  couponCode: string | null;
  isCartOpen: boolean;
  isSearchOpen: boolean;
  toastMessage: string | null;

  openCart: () => void;
  closeCart: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  showToast: (msg: string) => void;
  clearToast: () => void;

  addToCart: (item: CartItemClient) => void;
  updateQuantity: (variantId: string, quantity: number) => void;
  removeFromCart: (variantId: string) => void;
  clearCart: () => void;
  setCouponCode: (code: string | null) => void;

  toggleWishlist: (item: WishlistItemClient) => void;
  removeFromWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
}

export const useShopStore = create<ShopStore>()(
  persist(
    (set, get) => ({
      cart: [],
      wishlist: [],
      couponCode: null,
      isCartOpen: false,
      isSearchOpen: false,
      toastMessage: null,

      openCart: () => set({ isCartOpen: true }),
      closeCart: () => set({ isCartOpen: false }),
      openSearch: () => set({ isSearchOpen: true }),
      closeSearch: () => set({ isSearchOpen: false }),
      showToast: (msg) => {
        set({ toastMessage: msg });
        setTimeout(() => {
          if (get().toastMessage === msg) {
            set({ toastMessage: null });
          }
        }, 3200);
      },
      clearToast: () => set({ toastMessage: null }),

      addToCart: (item) => {
        const existing = get().cart.find((c) => c.variantId === item.variantId);
        if (existing) {
          const nextQty = Math.min(existing.quantity + item.quantity, item.maxStock);
          set({
            cart: get().cart.map((c) =>
              c.variantId === item.variantId ? { ...c, quantity: nextQty } : c
            ),
            isCartOpen: true,
          });
        } else {
          set({
            cart: [...get().cart, { ...item, quantity: Math.min(item.quantity, item.maxStock) }],
            isCartOpen: true,
          });
        }
        get().showToast(`Added ${item.name} to your bag`);
      },

      updateQuantity: (variantId, quantity) => {
        if (quantity <= 0) {
          set({ cart: get().cart.filter((c) => c.variantId !== variantId) });
          return;
        }
        set({
          cart: get().cart.map((c) =>
            c.variantId === variantId
              ? { ...c, quantity: Math.min(quantity, c.maxStock) }
              : c
          ),
        });
      },

      removeFromCart: (variantId) =>
        set({ cart: get().cart.filter((c) => c.variantId !== variantId) }),

      clearCart: () => set({ cart: [], couponCode: null }),

      setCouponCode: (code) => set({ couponCode: code }),

      toggleWishlist: (item) => {
        const exists = get().wishlist.some((w) => w.productId === item.productId);
        if (exists) {
          set({
            wishlist: get().wishlist.filter((w) => w.productId !== item.productId),
          });
          get().showToast(`Removed ${item.name} from wishlist`);
        } else {
          set({ wishlist: [...get().wishlist, item] });
          get().showToast(`Saved ${item.name} to wishlist`);
        }
      },

      removeFromWishlist: (productId) =>
        set({ wishlist: get().wishlist.filter((w) => w.productId !== productId) }),

      isInWishlist: (productId) => get().wishlist.some((w) => w.productId === productId),
    }),
    {
      name: "rk-atelier-shop-v1",
      partialize: (state) => ({
        cart: state.cart,
        wishlist: state.wishlist,
        couponCode: state.couponCode,
      }),
    }
  )
);
