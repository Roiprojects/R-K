import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { recordAuditLog } from "@/lib/audit";

export async function POST(req: NextRequest) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Forbidden — Admin role required." }, { status: 403 });
  }

  try {
    const body = await req.json();
    const { action, payload } = body as { action: string; payload: Record<string, unknown> };

    switch (action) {
      case "CREATE_PRODUCT": {
        const name = String(payload.name || "").trim();
        const slug =
          String(payload.slug || "")
            .trim()
            .toLowerCase()
            .replace(/[^a-z0-9-]+/g, "-") ||
          name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
        const sku = String(payload.sku || `RK-${Date.now().toString(36).toUpperCase()}`);
        const priceCents = Math.round(Number(payload.priceDollars || 0) * 100);
        const categoryId = String(payload.categoryId || "");
        const imageUrl = String(payload.imageUrl || "/images/prod-handbag.jpg");
        const colorName = String(payload.colorName || "Obsidian Black");
        const size = String(payload.size || "One Size");
        const stock = Math.max(0, Number(payload.stock || 5));

        const created = await prisma.product.create({
          data: {
            name,
            slug,
            sku,
            subtitle: String(payload.subtitle || ""),
            description: String(payload.description || "Curated R & K ATELIER creation."),
            priceCents,
            categoryId,
            isFeatured: Boolean(payload.isFeatured),
            isNewArrival: Boolean(payload.isNewArrival),
            isBestseller: Boolean(payload.isBestseller),
            isSampleSeed: false,
            images: { create: [{ url: imageUrl, alt: name, sortOrder: 0 }] },
            variants: {
              create: [{ sku: `${sku}-01`, colorName, colorHex: "#0B0B0B", size, stock }],
            },
          },
        });

        await recordAuditLog({
          actorId: admin.id,
          actorEmail: admin.email,
          action: "CREATE_PRODUCT",
          entityType: "Product",
          entityId: created.id,
          details: `Created product ${created.name} (${created.sku})`,
        });
        return NextResponse.json({ product: created }, { status: 201 });
      }

      case "TOGGLE_PRODUCT_ACTIVE": {
        const id = String(payload.id);
        const isActive = Boolean(payload.isActive);
        await prisma.product.update({ where: { id }, data: { isActive } });
        await recordAuditLog({
          actorId: admin.id,
          actorEmail: admin.email,
          action: "TOGGLE_PRODUCT_ACTIVE",
          entityType: "Product",
          entityId: id,
          details: `Set active=${isActive}`,
        });
        return NextResponse.json({ ok: true });
      }

      case "UPDATE_STOCK": {
        const variantId = String(payload.variantId);
        const stock = Math.max(0, Number(payload.stock));
        const updated = await prisma.productVariant.update({
          where: { id: variantId },
          data: { stock },
        });
        await recordAuditLog({
          actorId: admin.id,
          actorEmail: admin.email,
          action: "UPDATE_STOCK",
          entityType: "ProductVariant",
          entityId: variantId,
          details: `Updated SKU ${updated.sku} stock to ${stock}`,
        });
        return NextResponse.json({ ok: true });
      }

      case "UPDATE_ORDER_STATUS": {
        const orderId = String(payload.orderId);
        const status = String(payload.status);
        const trackingNumber =
          payload.trackingNumber !== undefined ? String(payload.trackingNumber) : undefined;
        await prisma.order.update({
          where: { id: orderId },
          data: {
            status,
            ...(trackingNumber !== undefined ? { trackingNumber } : {}),
          },
        });
        await recordAuditLog({
          actorId: admin.id,
          actorEmail: admin.email,
          action: "UPDATE_ORDER_STATUS",
          entityType: "Order",
          entityId: orderId,
          details: `Updated status to ${status}`,
        });
        return NextResponse.json({ ok: true });
      }

      case "ISSUE_REFUND": {
        const orderId = String(payload.orderId);
        const reason = String(payload.reason || "Customer refund processed by Atelier Admin");
        const order = await prisma.order.findUnique({ where: { id: orderId } });
        if (!order) return NextResponse.json({ error: "Order not found" }, { status: 404 });

        await prisma.$transaction([
          prisma.refund.create({
            data: {
              orderId: order.id,
              amountCents: order.totalCents,
              reason,
              status: "PROCESSED",
              processedBy: admin.email,
            },
          }),
          prisma.order.update({
            where: { id: order.id },
            data: { paymentStatus: "REFUNDED", status: "CANCELLED" },
          }),
        ]);

        await recordAuditLog({
          actorId: admin.id,
          actorEmail: admin.email,
          action: "ISSUE_REFUND",
          entityType: "Order",
          entityId: order.id,
          details: `Refunded ${order.orderNumber} (${order.totalCents} cents): ${reason}`,
        });
        return NextResponse.json({ ok: true });
      }

      case "CREATE_COUPON": {
        const code = String(payload.code || "").trim().toUpperCase();
        const coupon = await prisma.coupon.create({
          data: {
            code,
            description: String(payload.description || "Atelier privilege"),
            discountType: String(payload.discountType || "PERCENT"),
            discountValue: Number(payload.discountValue || 10),
            minOrderCents: Math.round(Number(payload.minOrderDollars || 0) * 100),
            isActive: true,
          },
        });
        await recordAuditLog({
          actorId: admin.id,
          actorEmail: admin.email,
          action: "CREATE_COUPON",
          entityType: "Coupon",
          entityId: coupon.id,
          details: `Created coupon ${coupon.code}`,
        });
        return NextResponse.json({ coupon }, { status: 201 });
      }

      case "TOGGLE_COUPON": {
        const id = String(payload.id);
        const isActive = Boolean(payload.isActive);
        await prisma.coupon.update({ where: { id }, data: { isActive } });
        return NextResponse.json({ ok: true });
      }

      case "UPDATE_SHIPPING": {
        const id = String(payload.id);
        await prisma.shippingMethod.update({
          where: { id },
          data: {
            rateCents: Math.round(Number(payload.rateDollars || 0) * 100),
            estimatedDays: String(payload.estimatedDays || "3–5 business days"),
            isActive: Boolean(payload.isActive),
          },
        });
        await recordAuditLog({
          actorId: admin.id,
          actorEmail: admin.email,
          action: "UPDATE_SHIPPING",
          entityType: "ShippingMethod",
          entityId: id,
          details: "Updated shipping rate/status",
        });
        return NextResponse.json({ ok: true });
      }

      case "UPDATE_CMS_PAGE": {
        const id = String(payload.id);
        await prisma.cmsPage.update({
          where: { id },
          data: {
            title: String(payload.title || ""),
            content: String(payload.content || ""),
            isDraft: Boolean(payload.isDraft),
          },
        });
        await recordAuditLog({
          actorId: admin.id,
          actorEmail: admin.email,
          action: "UPDATE_CMS_PAGE",
          entityType: "CmsPage",
          entityId: id,
          details: `Updated CMS page ${String(payload.title || "")}`,
        });
        return NextResponse.json({ ok: true });
      }

      case "MODERATE_REVIEW": {
        const id = String(payload.id);
        const isApproved = Boolean(payload.isApproved);
        await prisma.review.update({ where: { id }, data: { isApproved } });
        await recordAuditLog({
          actorId: admin.id,
          actorEmail: admin.email,
          action: "MODERATE_REVIEW",
          entityType: "Review",
          entityId: id,
          details: `Set review approved=${isApproved}`,
        });
        return NextResponse.json({ ok: true });
      }

      default:
        return NextResponse.json({ error: "Unknown admin action." }, { status: 400 });
    }
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Admin operation failed.";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
