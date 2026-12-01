import React from "react";
import { CmsPolicyView } from "@/components/CmsPolicyView";
export const dynamic = "force-dynamic";
export default function TermsPage() {
  return <CmsPolicyView slug="terms-and-conditions" fallbackTitle="Terms & Conditions" />;
}
