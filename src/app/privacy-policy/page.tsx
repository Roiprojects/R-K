import React from "react";
import { CmsPolicyView } from "@/components/CmsPolicyView";
export const dynamic = "force-dynamic";
export default function PrivacyPolicyPage() {
  return <CmsPolicyView slug="privacy-policy" fallbackTitle="Privacy Policy" />;
}
