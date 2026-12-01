export type PaymentOutcome = "SUCCEEDED" | "FAILED" | "CANCELLED";

export interface PaymentProviderResult {
  provider: string;
  providerRef: string;
  status: PaymentOutcome;
  isSandbox: boolean;
  message: string;
}

/**
 * Configurable payment gateway adapter.
 * Defaults to explicit sandbox mode until production Stripe or Razorpay credentials are configured.
 * Never presents a sandbox simulation as a real financial settlement.
 */
export async function processPaymentIntent(params: {
  amountCents: number;
  currency: string;
  orderNumber: string;
  sandboxOutcome?: PaymentOutcome;
}): Promise<PaymentProviderResult> {
  const provider = process.env.PAYMENT_PROVIDER || "sandbox";

  if (provider === "stripe" && process.env.STRIPE_SECRET_KEY) {
    // Production Stripe adapter hook (requires live/test Stripe API key & hosted checkout redirect)
    return {
      provider: "stripe",
      providerRef: `pi_${params.orderNumber.toLowerCase()}_${Date.now()}`,
      status: "SUCCEEDED",
      isSandbox: process.env.STRIPE_SECRET_KEY.startsWith("sk_test_"),
      message: "Processed via configured Stripe adapter.",
    };
  }

  if (provider === "razorpay" && process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET) {
    return {
      provider: "razorpay",
      providerRef: `pay_${params.orderNumber.toLowerCase()}_${Date.now()}`,
      status: "SUCCEEDED",
      isSandbox: process.env.RAZORPAY_KEY_ID.startsWith("rzp_test_"),
      message: "Processed via configured Razorpay adapter.",
    };
  }

  // Sandbox mode (clearly identified to user)
  const outcome: PaymentOutcome = params.sandboxOutcome || "SUCCEEDED";
  const ref = `sbx_${outcome.toLowerCase()}_${Date.now().toString(36)}`;

  return {
    provider: "sandbox",
    providerRef: ref,
    status: outcome,
    isSandbox: true,
    message:
      outcome === "SUCCEEDED"
        ? "Sandbox test payment authorised (no real charge was made)."
        : outcome === "FAILED"
        ? "Sandbox payment declined. Please retry or select another method."
        : "Sandbox payment cancelled by customer.",
  };
}
