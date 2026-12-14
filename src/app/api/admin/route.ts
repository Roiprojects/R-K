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
      /* ==================== PRODUCTS & ACCESSORIES ==================== */
      case "CREATE_PRODUCT": {
        const name = String(payload.name || "").trim();
        const slug =
          String(payload.slug || "")
            .trim()
            .toLowerCase()
            .replace(/[^a-z0-9-]+/g, "-") ||
          `${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now().toString(36)}`;
        const sku = String(payload.sku || `RK-${Date.now().toString(36).toUpperCase()}`);
        const priceCents = Math.round(Number(payload.priceDollars || 0) * 100);
        const categoryId = String(payload.categoryId || "");
        const brandId = payload.brandId ? String(payload.brandId) : null;
        const subBrandId = payload.subBrandId ? String(payload.subBrandId) : null;
        const imageUrl = String(payload.imageUrl || "/images/prod-handbag.jpg");

        const rawVariants = Array.isArray(payload.variants) ? payload.variants : [];
        const variantsToCreate =
          rawVariants.length > 0
            ? rawVariants.map((v: Record<string, unknown>, idx: number) => ({
                sku: String(v.sku || `${sku}-V${idx + 1}`),
                colorName: String(v.colorName || "Obsidian Black"),
                colorHex: String(v.colorHex || "#0B0B0B"),
                size: String(v.size || "One Size"),
                stock: Math.max(0, Number(v.stock ?? 10)),
              }))
            : [
                {
                  sku: `${sku}-01`,
                  colorName: String(payload.colorName || "Obsidian Black"),
                  colorHex: String(payload.colorHex || "#0B0B0B"),
                  size: String(payload.size || "One Size"),
                  stock: Math.max(0, Number(payload.stock ?? 10)),
                },
              ];

        const specifications = Array.isArray(payload.specifications)
          ? payload.specifications.filter(
              (s: Record<string, unknown>) => String(s.key || "").trim() && String(s.value || "").trim()
            )
          : [];

        const priceOverrides =
          payload.priceOverrides && typeof payload.priceOverrides === "object"
            ? (payload.priceOverrides as Record<string, number>)
            : {};

        const created = await prisma.product.create({
          data: {
            name,
            slug,
            sku,
            subtitle: String(payload.subtitle || ""),
            description: String(payload.description || "Curated R & K ATELIER creation."),
            materials: String(payload.materials || ""),
            careInstructions: String(payload.careInstructions || ""),
            specifications,
            priceCents,
            priceOverrides,
            categoryId,
            brandId,
            subBrandId,
            isFeatured: Boolean(payload.isFeatured),
            isNewArrival: Boolean(payload.isNewArrival),
            isBestseller: Boolean(payload.isBestseller),
            isSampleSeed: false,
            images: { create: [{ url: imageUrl, alt: name, sortOrder: 0 }] },
            variants: { create: variantsToCreate },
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

      case "UPDATE_PRODUCT": {
        const id = String(payload.id);
        const priceCents = Math.round(Number(payload.priceDollars || 0) * 100);
        const specifications = Array.isArray(payload.specifications)
          ? payload.specifications.filter(
              (s: Record<string, unknown>) => String(s.key || "").trim() && String(s.value || "").trim()
            )
          : [];
        const priceOverrides =
          payload.priceOverrides && typeof payload.priceOverrides === "object"
            ? (payload.priceOverrides as Record<string, number>)
            : {};

        const updated = await prisma.product.update({
          where: { id },
          data: {
            name: String(payload.name || ""),
            sku: String(payload.sku || ""),
            subtitle: String(payload.subtitle || ""),
            description: String(payload.description || ""),
            materials: String(payload.materials || ""),
            careInstructions: String(payload.careInstructions || ""),
            specifications,
            priceCents,
            priceOverrides,
            categoryId: String(payload.categoryId || ""),
            brandId: payload.brandId ? String(payload.brandId) : null,
            subBrandId: payload.subBrandId ? String(payload.subBrandId) : null,
            isFeatured: Boolean(payload.isFeatured),
            isNewArrival: Boolean(payload.isNewArrival),
            isBestseller: Boolean(payload.isBestseller),
            isActive: Boolean(payload.isActive ?? true),
          },
        });

        // Update primary image if provided
        if (payload.imageUrl) {
          const existingImgs = await prisma.productImage.findMany({ where: { productId: id } });
          if (existingImgs[0]) {
            await prisma.productImage.update({
              where: { id: existingImgs[0].id },
              data: { url: String(payload.imageUrl), alt: updated.name },
            });
          } else {
            await prisma.productImage.create({
              data: { productId: id, url: String(payload.imageUrl), alt: updated.name, sortOrder: 0, isHover: false },
            });
          }
        }

        // Replace variants if provided
        if (Array.isArray(payload.variants) && payload.variants.length > 0) {
          await prisma.productVariant.deleteMany({ where: { productId: id } });
          for (let i = 0; i < payload.variants.length; i++) {
            const v = payload.variants[i] as Record<string, unknown>;
            await prisma.productVariant.create({
              data: {
                productId: id,
                sku: String(v.sku || `${updated.sku}-V${i + 1}`),
                colorName: String(v.colorName || "Obsidian Black"),
                colorHex: String(v.colorHex || "#0B0B0B"),
                size: String(v.size || "One Size"),
                priceCents: null,
                stock: Math.max(0, Number(v.stock ?? 0)),
                lowStockThreshold: 5,
              },
            });
          }
        }

        await recordAuditLog({
          actorId: admin.id,
          actorEmail: admin.email,
          action: "UPDATE_PRODUCT",
          entityType: "Product",
          entityId: id,
          details: `Updated product ${updated.name} (base $${(priceCents / 100).toFixed(2)})`,
        });
        return NextResponse.json({ product: updated });
      }

      case "DELETE_PRODUCT": {
        const id = String(payload.id);
        await prisma.productVariant.deleteMany({ where: { productId: id } });
        await prisma.productImage.deleteMany({ where: { productId: id } });
        await prisma.product.deleteMany({ where: { id } });
        await recordAuditLog({
          actorId: admin.id,
          actorEmail: admin.email,
          action: "DELETE_PRODUCT",
          entityType: "Product",
          entityId: id,
          details: `Deleted product ${id}`,
        });
        return NextResponse.json({ ok: true });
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

      /* ==================== CATEGORIES & SUBCATEGORIES ==================== */
      case "CREATE_CATEGORY": {
        const name = String(payload.name || "").trim();
        const parentId = payload.parentId ? String(payload.parentId) : null;
        const slugPart = name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
        let fullPath = slugPart;
        let level = 0;
        let slug = slugPart;

        if (parentId) {
          const parent = await prisma.category.findUnique({ where: { id: parentId } });
          if (parent) {
            fullPath = `${parent.fullPath}/${slugPart}`;
            level = parent.level + 1;
            slug = `${parent.slug}-${slugPart}`;
          }
        }

        const created = await prisma.category.create({
          data: {
            name,
            slug,
            fullPath,
            description: String(payload.description || `Curated ${name} collection.`),
            image: payload.image ? String(payload.image) : null,
            parentId,
            level,
            sortOrder: 99,
            trademarkRef: payload.trademarkRef ? String(payload.trademarkRef) : null,
            isActive: true,
          },
        });
        await recordAuditLog({
          actorId: admin.id,
          actorEmail: admin.email,
          action: "CREATE_CATEGORY",
          entityType: "Category",
          entityId: created.id,
          details: `Added category ${created.fullPath}`,
        });
        return NextResponse.json({ category: created }, { status: 201 });
      }

      case "DELETE_CATEGORY": {
        const id = String(payload.id);
        await prisma.category.deleteMany({ where: { id } });
        return NextResponse.json({ ok: true });
      }

      /* ==================== BRANDS & SUB-BRANDS ==================== */
      case "CREATE_BRAND": {
        const name = String(payload.name || "").trim();
        const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
        const created = await prisma.brand.create({
          data: {
            name,
            slug,
            description: String(payload.description || ""),
            origin: String(payload.origin || "R & K Maison"),
            isActive: true,
          },
        });
        await recordAuditLog({
          actorId: admin.id,
          actorEmail: admin.email,
          action: "CREATE_BRAND",
          entityType: "Brand",
          entityId: created.id,
          details: `Created brand ${name}`,
        });
        return NextResponse.json({ brand: created }, { status: 201 });
      }

      case "DELETE_BRAND": {
        const id = String(payload.id);
        await prisma.subBrand.deleteMany({ where: { brandId: id } });
        await prisma.brand.deleteMany({ where: { id } });
        return NextResponse.json({ ok: true });
      }

      case "CREATE_SUBBRAND": {
        const name = String(payload.name || "").trim();
        const brandId = String(payload.brandId);
        const created = await prisma.subBrand.create({
          data: {
            brandId,
            name,
            slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
            description: String(payload.description || ""),
            isActive: true,
          },
        });
        return NextResponse.json({ subBrand: created }, { status: 201 });
      }

      case "DELETE_SUBBRAND": {
        const id = String(payload.id);
        await prisma.subBrand.deleteMany({ where: { id } });
        return NextResponse.json({ ok: true });
      }

      /* ==================== ATTRIBUTES & FILTERS ==================== */
      case "CREATE_ATTRIBUTE": {
        const created = await prisma.attribute.create({
          data: {
            type: String(payload.type || "SIZE"),
            name: String(payload.name || "").trim(),
            value: String(payload.value || payload.name || "").trim(),
            departmentSlug: String(payload.departmentSlug || "all"),
            isActive: true,
          },
        });
        return NextResponse.json({ attribute: created }, { status: 201 });
      }

      case "DELETE_ATTRIBUTE": {
        const id = String(payload.id);
        await prisma.attribute.deleteMany({ where: { id } });
        return NextResponse.json({ ok: true });
      }

      /* ==================== REGIONS, LANGUAGES & CURRENCIES ==================== */
      case "CREATE_REGION": {
        const created = await prisma.region.create({
          data: {
            countryCode: String(payload.countryCode || "").trim().toUpperCase(),
            countryName: String(payload.countryName || "").trim(),
            languageCode: String(payload.languageCode || "en").trim().toLowerCase(),
            languageLabel: String(payload.languageLabel || "English").trim(),
            currencyCode: String(payload.currencyCode || "USD").trim().toUpperCase(),
            currencySymbol: String(payload.currencySymbol || "$").trim(),
            exchangeRate: Math.max(0.0001, Number(payload.exchangeRate || 1)),
            flag: String(payload.countryCode || "US").trim().toUpperCase(),
            isDefault: false,
            isActive: true,
          },
        });
        await recordAuditLog({
          actorId: admin.id,
          actorEmail: admin.email,
          action: "CREATE_REGION",
          entityType: "Region",
          entityId: created.id,
          details: `Added region ${created.countryName} (${created.currencyCode} @ ${created.exchangeRate})`,
        });
        return NextResponse.json({ region: created }, { status: 201 });
      }

      case "UPDATE_REGION": {
        const id = String(payload.id);
        const updated = await prisma.region.update({
          where: { id },
          data: {
            languageLabel: String(payload.languageLabel || "English"),
            currencyCode: String(payload.currencyCode || "USD").toUpperCase(),
            currencySymbol: String(payload.currencySymbol || "$"),
            exchangeRate: Math.max(0.0001, Number(payload.exchangeRate || 1)),
            isActive: Boolean(payload.isActive ?? true),
          },
        });
        await recordAuditLog({
          actorId: admin.id,
          actorEmail: admin.email,
          action: "UPDATE_REGION",
          entityType: "Region",
          entityId: id,
          details: `Updated ${updated.countryName} currency ${updated.currencyCode} rate to ${updated.exchangeRate}`,
        });
        return NextResponse.json({ region: updated });
      }

      case "DELETE_REGION": {
        const id = String(payload.id);
        await prisma.region.deleteMany({ where: { id } });
        return NextResponse.json({ ok: true });
      }

      /* ==================== PAYMENT GATEWAYS ==================== */
      case "UPDATE_PAYMENT_GATEWAY": {
        const id = String(payload.id);
        const updated = await prisma.paymentGateway.update({
          where: { id },
          data: {
            mode: payload.mode === "LIVE" ? "LIVE" : "SANDBOX",
            isActive: Boolean(payload.isActive),
            publicKey: String(payload.publicKey || ""),
            secretKeyMasked: String(payload.secretKeyMasked || ""),
            webhookSecretMasked: String(payload.webhookSecretMasked || ""),
            supportedCurrencies: String(payload.supportedCurrencies || "ALL"),
          },
        });
        await recordAuditLog({
          actorId: admin.id,
          actorEmail: admin.email,
          action: "UPDATE_PAYMENT_GATEWAY",
          entityType: "PaymentGateway",
          entityId: id,
          details: `Updated gateway ${updated.name} (${updated.mode}, active=${updated.isActive})`,
        });
        return NextResponse.json({ gateway: updated });
      }

      /* ==================== STOCK / ORDERS / REFUNDS / COUPONS / SHIPPING / CMS / REVIEWS ==================== */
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
        return NextResponse.json({ ok: true });
      }

      case "MODERATE_REVIEW": {
        const id = String(payload.id);
        const isApproved = Boolean(payload.isApproved);
        await prisma.review.update({ where: { id }, data: { isApproved } });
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
