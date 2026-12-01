import React from "react";
import { CmsPolicyView } from "@/components/CmsPolicyView";
export const dynamic = "force-dynamic";
export default function CookiePolicyPage() {
  return <CmsPolicyView slug="cookie-policy" fallbackTitle="Cookie Policy" />;
}
