"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface ClientRegion {
  id: string;
  countryCode: string;
  countryName: string;
  languageCode: string;
  languageLabel: string;
  currencyCode: string;
  currencySymbol: string;
  exchangeRate: number;
  flag: string;
  isDefault: boolean;
  isActive: boolean;
}

export const DEFAULT_REGIONS: ClientRegion[] = [
  { id: "reg_us", countryCode: "US", countryName: "United States", languageCode: "en", languageLabel: "English", currencyCode: "USD", currencySymbol: "$", exchangeRate: 1.0, flag: "US", isDefault: true, isActive: true },
  { id: "reg_in", countryCode: "IN", countryName: "India", languageCode: "hi", languageLabel: "English / हिन्दी", currencyCode: "INR", currencySymbol: "₹", exchangeRate: 84.5, flag: "IN", isDefault: false, isActive: true },
  { id: "reg_gb", countryCode: "GB", countryName: "United Kingdom", languageCode: "en", languageLabel: "English (UK)", currencyCode: "GBP", currencySymbol: "£", exchangeRate: 0.79, flag: "GB", isDefault: false, isActive: true },
  { id: "reg_fr", countryCode: "FR", countryName: "France", languageCode: "fr", languageLabel: "Français", currencyCode: "EUR", currencySymbol: "€", exchangeRate: 0.92, flag: "FR", isDefault: false, isActive: true },
  { id: "reg_it", countryCode: "IT", countryName: "Italy", languageCode: "it", languageLabel: "Italiano", currencyCode: "EUR", currencySymbol: "€", exchangeRate: 0.92, flag: "IT", isDefault: false, isActive: true },
  { id: "reg_ae", countryCode: "AE", countryName: "United Arab Emirates", languageCode: "ar", languageLabel: "العربية / English", currencyCode: "AED", currencySymbol: "د.إ", exchangeRate: 3.67, flag: "AE", isDefault: false, isActive: true },
  { id: "reg_jp", countryCode: "JP", countryName: "Japan", languageCode: "ja", languageLabel: "日本語", currencyCode: "JPY", currencySymbol: "¥", exchangeRate: 154.0, flag: "JP", isDefault: false, isActive: true },
  { id: "reg_de", countryCode: "DE", countryName: "Germany", languageCode: "de", languageLabel: "Deutsch", currencyCode: "EUR", currencySymbol: "€", exchangeRate: 0.92, flag: "DE", isDefault: false, isActive: true },
  { id: "reg_ca", countryCode: "CA", countryName: "Canada", languageCode: "en", languageLabel: "English / Français", currencyCode: "CAD", currencySymbol: "C$", exchangeRate: 1.39, flag: "CA", isDefault: false, isActive: true },
  { id: "reg_au", countryCode: "AU", countryName: "Australia", languageCode: "en", languageLabel: "English (AU)", currencyCode: "AUD", currencySymbol: "A$", exchangeRate: 1.53, flag: "AU", isDefault: false, isActive: true },
];

const UI_TRANSLATIONS: Record<string, Record<string, string>> = {
  en: {
    newArrivals: "NEW ARRIVALS",
    clothing: "CLOTHING",
    footwear: "FOOTWEAR",
    leatherGoods: "LEATHER GOODS",
    textiles: "TEXTILES",
    accessories: "ACCESSORIES",
    collections: "COLLECTIONS",
    addToBag: "Add to Shopping Bag",
    quickAdd: "Quick Add to Bag",
    checkout: "Checkout",
  },
  hi: {
    newArrivals: "नया संग्रह",
    clothing: "वस्त्र",
    footwear: "फुटवियर",
    leatherGoods: "लेदर गुड्स",
    textiles: "टेक्सटाइल्स",
    accessories: "एक्सेसरीज़",
    collections: "कलेक्शंस",
    addToBag: "शॉपिंग बैग में जोड़ें",
    quickAdd: "बैग में जोड़ें",
    checkout: "चेकआउट",
  },
  fr: {
    newArrivals: "NOUVEAUTÉS",
    clothing: "PRÊT-À-PORTER",
    footwear: "CHAUSSURES",
    leatherGoods: "MAROQUINERIE",
    textiles: "TEXTILES",
    accessories: "ACCESSOIRES",
    collections: "COLLECTIONS",
    addToBag: "Ajouter au Panier",
    quickAdd: "Ajout Rapide",
    checkout: "Commander",
  },
  it: {
    newArrivals: "NUOVI ARRIVI",
    clothing: "ABBIGLIAMENTO",
    footwear: "CALZATURE",
    leatherGoods: "PELLETTERIA",
    textiles: "TESSILI",
    accessories: "ACCESSORI",
    collections: "COLLEZIONI",
    addToBag: "Aggiungi alla Borsa",
    quickAdd: "Aggiungi",
    checkout: "Acquista",
  },
  de: {
    newArrivals: "NEUHEITEN",
    clothing: "KLEIDUNG",
    footwear: "SCHUHE",
    leatherGoods: "LEDERWAREN",
    textiles: "TEXTILIEN",
    accessories: "ACCESSOIRES",
    collections: "KOLLEKTIONEN",
    addToBag: "In den Warenkorb",
    quickAdd: "Schnellkauf",
    checkout: "Zur Kasse",
  },
  ja: {
    newArrivals: "新作",
    clothing: "ウェア",
    footwear: "シューズ",
    leatherGoods: "レザーグッズ",
    textiles: "テキスタイル",
    accessories: "アクセサリー",
    collections: "コレクション",
    addToBag: "バッグに追加",
    quickAdd: "カートに追加",
    checkout: "チェックアウト",
  },
  ar: {
    newArrivals: "وصل حديثاً",
    clothing: "الأزياء",
    footwear: "الأحذية",
    leatherGoods: "الجلديات",
    textiles: "المنسوجات",
    accessories: "الإكسسوارات",
    collections: "المجموعات",
    addToBag: "أضف إلى الحقيبة",
    quickAdd: "إضافة سريعة",
    checkout: "إتمام الطلب",
  },
};

interface LocaleStore {
  regions: ClientRegion[];
  activeCountryCode: string;
  setRegions: (regions: ClientRegion[]) => void;
  setCountryCode: (code: string) => void;
  getActiveRegion: () => ClientRegion;
  formatRegionalPrice: (usdCents: number, overrides?: Record<string, number>) => string;
  t: (key: string) => string;
}

export const useLocaleStore = create<LocaleStore>()(
  persist(
    (set, get) => ({
      regions: DEFAULT_REGIONS,
      activeCountryCode: "US",

      setRegions: (regions) => {
        if (regions.length > 0) set({ regions });
      },

      setCountryCode: (code) => set({ activeCountryCode: code }),

      getActiveRegion: () => {
        const { regions, activeCountryCode } = get();
        return (
          regions.find((r) => r.countryCode === activeCountryCode) ||
          regions.find((r) => r.isDefault) ||
          DEFAULT_REGIONS[0]
        );
      },

      formatRegionalPrice: (usdCents, overrides) => {
        const region = get().getActiveRegion();
        const overrideMinor = overrides?.[region.currencyCode];
        const convertedAmount =
          overrideMinor !== undefined
            ? overrideMinor / 100
            : (usdCents / 100) * region.exchangeRate;

        const isZeroDecimal =
          region.currencyCode === "JPY" || region.currencyCode === "INR";

        try {
          const locale =
            region.countryCode === "IN"
              ? "en-IN"
              : region.countryCode === "GB"
              ? "en-GB"
              : region.countryCode === "FR"
              ? "fr-FR"
              : region.countryCode === "DE"
              ? "de-DE"
              : region.countryCode === "JP"
              ? "ja-JP"
              : "en-US";

          return new Intl.NumberFormat(locale, {
            style: "currency",
            currency: region.currencyCode,
            minimumFractionDigits: isZeroDecimal || convertedAmount % 1 === 0 ? 0 : 2,
            maximumFractionDigits: isZeroDecimal ? 0 : 2,
          }).format(isZeroDecimal ? Math.round(convertedAmount) : convertedAmount);
        } catch {
          return `${region.currencySymbol}${Math.round(convertedAmount).toLocaleString()}`;
        }
      },

      t: (key) => {
        const region = get().getActiveRegion();
        const dict = UI_TRANSLATIONS[region.languageCode] || UI_TRANSLATIONS.en;
        return dict[key] || UI_TRANSLATIONS.en[key] || key;
      },
    }),
    {
      name: "rk-atelier-locale-v1",
      partialize: (state) => ({ activeCountryCode: state.activeCountryCode }),
    }
  )
);
