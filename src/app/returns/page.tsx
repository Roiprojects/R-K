import React from "react";
import { CmsPolicyView } from "@/components/CmsPolicyView";
export const dynamic = "force-dynamic";
export default function ReturnsPage() {
  return <CmsPolicyView slug="returns-policy" fallbackTitle="Returns & Exchanges" />;
}
