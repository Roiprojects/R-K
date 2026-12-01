import React from "react";
import { CmsPolicyView } from "@/components/CmsPolicyView";
export const dynamic = "force-dynamic";
export default function ShippingPage() {
  return <CmsPolicyView slug="shipping-policy" fallbackTitle="Shipping Information" />;
}
