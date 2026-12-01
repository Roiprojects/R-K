import React from "react";
import { CmsPolicyView } from "@/components/CmsPolicyView";
export const dynamic = "force-dynamic";
export default function RefundPolicyPage() {
  return <CmsPolicyView slug="refund-policy" fallbackTitle="Refund Policy" />;
}
