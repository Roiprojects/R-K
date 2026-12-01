import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { formatPrice } from "@/lib/currency";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorised" }, { status: 401 });

  const { id } = await params;
  const isAdmin = user.role === "ADMIN" || user.role === "SUPER_ADMIN";

  const order = await prisma.order.findFirst({
    where: isAdmin ? { id } : { id, userId: user.id },
    include: { items: true },
  });

  if (!order) {
    return NextResponse.json({ error: "Invoice not found" }, { status: 404 });
  }

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>Invoice ${order.orderNumber} — R &amp; K ATELIER</title>
<style>
  body { font-family: Georgia, serif; color: #191511; background: #FAF8F5; padding: 48px; max-width: 780px; margin: 0 auto; }
  .header { display: flex; justify-content: space-between; border-bottom: 1px solid #B69A60; padding-bottom: 24px; margin-bottom: 32px; }
  h1 { margin: 0; letter-spacing: 0.2em; font-weight: normal; font-size: 22px; }
  table { width: 100%; border-collapse: collapse; margin: 24px 0; font-family: sans-serif; font-size: 13px; }
  th, td { text-align: left; padding: 12px 8px; border-bottom: 1px solid #E5DFD5; }
  th { text-transform: uppercase; letter-spacing: 0.14em; font-size: 10px; color: #5C534A; }
  .right { text-align: right; }
  .totals { margin-left: auto; width: 280px; font-family: sans-serif; font-size: 13px; }
  .totals div { display: flex; justify-content: space-between; padding: 6px 0; }
  .grand { border-top: 1px solid #191511; font-weight: bold; font-size: 15px; padding-top: 10px !important; }
</style>
</head>
<body>
  <div class="header">
    <div>
      <h1>R &amp; K ATELIER</h1>
      <p style="font-family:sans-serif;font-size:12px;color:#5C534A;">Luxury Fashion, Leather Goods, Footwear, Textiles &amp; Accessories</p>
    </div>
    <div style="text-align:right;font-family:sans-serif;font-size:12px;">
      <strong>INVOICE</strong><br/>
      Order: ${order.orderNumber}<br/>
      Date: ${order.createdAt.toISOString().slice(0, 10)}<br/>
      Status: ${order.paymentStatus}
    </div>
  </div>
  <div style="font-family:sans-serif;font-size:13px;margin-bottom:24px;">
    <strong>Billed &amp; Shipped To:</strong><br/>
    ${order.shippingName}<br/>
    ${order.shippingLine1}${order.shippingLine2 ? `, ${order.shippingLine2}` : ""}<br/>
    ${order.shippingCity}, ${order.shippingState} ${order.shippingPostal}<br/>
    ${order.shippingCountry}
  </div>
  <table>
    <thead>
      <tr><th>Piece</th><th>Variant / SKU</th><th class="right">Qty</th><th class="right">Total</th></tr>
    </thead>
    <tbody>
      ${order.items
        .map(
          (i) =>
            `<tr><td>${i.productName}</td><td>${i.variantLabel} (${i.sku})</td><td class="right">${i.quantity}</td><td class="right">${formatPrice(i.unitPriceCents * i.quantity)}</td></tr>`
        )
        .join("")}
    </tbody>
  </table>
  <div class="totals">
    <div><span>Subtotal</span><span>${formatPrice(order.subtotalCents)}</span></div>
    ${order.discountCents > 0 ? `<div><span>Discount</span><span>-${formatPrice(order.discountCents)}</span></div>` : ""}
    <div><span>Shipping</span><span>${order.shippingCents === 0 ? "Complimentary" : formatPrice(order.shippingCents)}</span></div>
    <div class="grand"><span>Total</span><span>${formatPrice(order.totalCents)}</span></div>
  </div>
</body>
</html>`;

  return new NextResponse(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Content-Disposition": `attachment; filename="RK-Atelier-Invoice-${order.orderNumber}.html"`,
    },
  });
}
