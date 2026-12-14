/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  createInitialStore,
  MemoryStore,
  UserRecord,
  AddressRecord,
  BrandRecord,
  SubBrandRecord,
  AttributeRecord,
  RegionConfigRecord,
  PaymentGatewayRecord,
  CategoryRecord,
  ProductRecord,
  ProductVariantRecord,
  ProductImageRecord,
  CollectionRecord,
  CollectionProductRecord,
  OrderRecord,
  OrderItemRecord,
  PaymentRecord,
  RefundRecord,
  CouponRecord,
  ShippingMethodRecord,
  ReturnRequestRecord,
  ReviewRecord,
  CmsPageRecord,
  NewsletterSubscriberRecord,
  ContactMessageRecord,
  AuditLogRecord,
} from "./seed-data";

export type HydratedBrand = BrandRecord & {
  subBrands: SubBrandRecord[];
  _count: { products: number };
};

export type HydratedCategory = CategoryRecord & {
  parent?: HydratedCategory | null;
  children: HydratedCategory[];
  _count: { products: number };
};

export type HydratedProduct = ProductRecord & {
  category: CategoryRecord;
  brand?: BrandRecord | null;
  subBrand?: SubBrandRecord | null;
  images: ProductImageRecord[];
  variants: ProductVariantRecord[];
  reviews: ReviewRecord[];
};

export type HydratedVariant = ProductVariantRecord & {
  product: HydratedProduct;
};

export type HydratedCollection = CollectionRecord & {
  products: (CollectionProductRecord & { product: HydratedProduct })[];
  _count: { products: number };
};

export type HydratedOrder = OrderRecord & {
  items: OrderItemRecord[];
  payments: PaymentRecord[];
  refunds: RefundRecord[];
  returnRequests: ReturnRequestRecord[];
  user: UserRecord | null;
};

export type HydratedPayment = PaymentRecord & {
  order: OrderRecord;
};

export type HydratedRefund = RefundRecord & {
  order: OrderRecord;
};

export type HydratedReturnRequest = ReturnRequestRecord & {
  order: OrderRecord;
};

export type HydratedReview = ReviewRecord & {
  product: ProductRecord;
};

export type HydratedUser = UserRecord & {
  _count: { orders: number; addresses: number };
};

const globalForStore = globalThis as unknown as { __rkStore?: MemoryStore };

function getStore(): MemoryStore {
  if (!globalForStore.__rkStore) {
    globalForStore.__rkStore = createInitialStore();
  }
  return globalForStore.__rkStore;
}

let idCounter = 1000;
function nextId(prefix: string) {
  idCounter += 1;
  return `${prefix}_${Date.now().toString(36)}_${idCounter}`;
}

function matchesWhere(record: any, where: any, store: MemoryStore, modelName: string): boolean {
  if (!where) return true;

  for (const [key, cond] of Object.entries(where)) {
    if (cond === undefined) continue;

    if (key === "OR" && Array.isArray(cond)) {
      if (!cond.some((sub) => matchesWhere(record, sub, store, modelName))) return false;
      continue;
    }

    if (key === "AND" && Array.isArray(cond)) {
      if (!cond.every((sub) => matchesWhere(record, sub, store, modelName))) return false;
      continue;
    }

    // Relation `some` filter (e.g. product.variants.some)
    if (key === "variants" && modelName === "product" && cond && typeof cond === "object" && "some" in cond) {
      const variants = store.productVariants.filter((v) => v.productId === record.id);
      if (!variants.some((v) => matchesWhere(v, (cond as any).some, store, "productVariant"))) {
        return false;
      }
      continue;
    }

    const val = record[key];

    if (cond === null || typeof cond !== "object" || cond instanceof Date) {
      if (val instanceof Date && cond instanceof Date) {
        if (val.getTime() !== cond.getTime()) return false;
      } else if (val !== cond) {
        return false;
      }
      continue;
    }

    const op = cond as Record<string, any>;
    if ("equals" in op && val !== op.equals) return false;
    if ("not" in op && val === op.not) return false;
    if ("in" in op && Array.isArray(op.in) && !op.in.includes(val)) return false;
    if ("gt" in op && !(val > op.gt)) return false;
    if ("gte" in op && !(val >= op.gte)) return false;
    if ("lt" in op && !(val < op.lt)) return false;
    if ("lte" in op && !(val <= op.lte)) return false;
    if ("contains" in op) {
      const hay = String(val ?? "").toLowerCase();
      const needle = String(op.contains ?? "").toLowerCase();
      if (!hay.includes(needle)) return false;
    }
  }
  return true;
}

function sortRecords(list: any[], orderBy: any): any[] {
  if (!orderBy) return list;
  const rules = Array.isArray(orderBy) ? orderBy : [orderBy];
  return [...list].sort((a, b) => {
    for (const rule of rules) {
      const [field, dir] = Object.entries(rule)[0] as [string, string];
      const av = a[field];
      const bv = b[field];
      if (av === bv) continue;
      const cmp =
        av instanceof Date && bv instanceof Date
          ? av.getTime() - bv.getTime()
          : typeof av === "number" && typeof bv === "number"
          ? av - bv
          : typeof av === "boolean" && typeof bv === "boolean"
          ? Number(av) - Number(bv)
          : String(av ?? "").localeCompare(String(bv ?? ""));
      if (cmp !== 0) return dir === "desc" ? -cmp : cmp;
    }
    return 0;
  });
}

function applySelect(obj: any, select: any): any {
  if (!select || !obj) return obj;
  const out: Record<string, any> = {};
  for (const [k, v] of Object.entries(select)) {
    if (v) out[k] = obj[k];
  }
  return out;
}

function hydrate(record: any, modelName: string, args: any, store: MemoryStore): any {
  if (!record) return null;
  let result: any = { ...record };

  const include = args?.include;
  const select = args?.select;

  if (include) {
    if (modelName === "category") {
      if (include.parent) {
        const parent = record.parentId
          ? store.categories.find((c) => c.id === record.parentId) || null
          : null;
        result.parent =
          typeof include.parent === "object"
            ? hydrate(parent, "category", include.parent, store)
            : parent;
      }
      if (include.children) {
        const childArgs = typeof include.children === "object" ? include.children : {};
        let kids = store.categories.filter((c) => c.parentId === record.id);
        if (childArgs.where) kids = kids.filter((k) => matchesWhere(k, childArgs.where, store, "category"));
        if (childArgs.orderBy) kids = sortRecords(kids, childArgs.orderBy);
        result.children = kids.map((k) => hydrate(k, "category", childArgs, store));
      }
      if (include._count?.select?.products) {
        result._count = {
          ...(result._count || {}),
          products: store.products.filter((p) => p.categoryId === record.id).length,
        };
      }
    }

    if (modelName === "brand") {
      if (include.subBrands) {
        result.subBrands = store.subBrands.filter((sb) => sb.brandId === record.id);
      }
      if (include._count?.select?.products) {
        result._count = {
          ...(result._count || {}),
          products: store.products.filter((p) => p.brandId === record.id).length,
        };
      }
    }

    if (modelName === "product") {
      if (include.brand) {
        result.brand = record.brandId
          ? store.brands.find((b) => b.id === record.brandId) || null
          : null;
      }
      if (include.subBrand) {
        result.subBrand = record.subBrandId
          ? store.subBrands.find((sb) => sb.id === record.subBrandId) || null
          : null;
      }
      if (include.category) {
        const cat = store.categories.find((c) => c.id === record.categoryId) || null;
        result.category =
          typeof include.category === "object"
            ? hydrate(cat, "category", include.category, store)
            : cat;
      }
      if (include.images) {
        const imgArgs = typeof include.images === "object" ? include.images : {};
        let imgs = store.productImages.filter((i) => i.productId === record.id);
        if (imgArgs.orderBy) imgs = sortRecords(imgs, imgArgs.orderBy);
        if (imgArgs.take) imgs = imgs.slice(0, imgArgs.take);
        result.images = imgs;
      }
      if (include.variants) {
        const varArgs = typeof include.variants === "object" ? include.variants : {};
        let vars = store.productVariants.filter((v) => v.productId === record.id);
        if (varArgs.orderBy) vars = sortRecords(vars, varArgs.orderBy);
        result.variants = vars;
      }
      if (include.reviews) {
        const revArgs = typeof include.reviews === "object" ? include.reviews : {};
        let revs = store.reviews.filter((r) => r.productId === record.id);
        if (revArgs.where) revs = revs.filter((r) => matchesWhere(r, revArgs.where, store, "review"));
        if (revArgs.orderBy) revs = sortRecords(revs, revArgs.orderBy);
        result.reviews = revs;
      }
    }

    if (modelName === "productVariant") {
      if (include.product) {
        const prod = store.products.find((p) => p.id === record.productId) || null;
        result.product =
          typeof include.product === "object"
            ? hydrate(prod, "product", include.product, store)
            : prod;
      }
    }

    if (modelName === "collection") {
      if (include.products) {
        const cpArgs = typeof include.products === "object" ? include.products : {};
        let cps = store.collectionProducts.filter((cp) => cp.collectionId === record.id);
        if (cpArgs.orderBy) cps = sortRecords(cps, cpArgs.orderBy);
        if (cpArgs.take) cps = cps.slice(0, cpArgs.take);
        result.products = cps.map((cp) => {
          const prod = store.products.find((p) => p.id === cp.productId) || null;
          return {
            ...cp,
            product:
              cpArgs.include?.product
                ? hydrate(
                    prod,
                    "product",
                    typeof cpArgs.include.product === "object" ? cpArgs.include.product : {},
                    store
                  )
                : prod,
          };
        });
      }
      if (include._count?.select?.products) {
        result._count = {
          ...(result._count || {}),
          products: store.collectionProducts.filter((cp) => cp.collectionId === record.id).length,
        };
      }
    }

    if (modelName === "order") {
      if (include.items) {
        result.items = store.orderItems.filter((i) => i.orderId === record.id);
      }
      if (include.payments) {
        result.payments = store.payments.filter((p) => p.orderId === record.id);
      }
      if (include.refunds) {
        result.refunds = store.refunds.filter((r) => r.orderId === record.id);
      }
      if (include.returnRequests) {
        result.returnRequests = store.returnRequests.filter((r) => r.orderId === record.id);
      }
      if (include.user) {
        const u = record.userId ? store.users.find((x) => x.id === record.userId) || null : null;
        result.user =
          typeof include.user === "object" && include.user.select
            ? applySelect(u, include.user.select)
            : u;
      }
    }

    if (modelName === "payment" || modelName === "refund" || modelName === "returnRequest") {
      if (include.order) {
        const ord = store.orders.find((o) => o.id === record.orderId) || null;
        result.order =
          typeof include.order === "object" && include.order.select
            ? applySelect(ord, include.order.select)
            : ord;
      }
    }

    if (modelName === "review") {
      if (include.product) {
        const prod = store.products.find((p) => p.id === record.productId) || null;
        result.product =
          typeof include.product === "object" && include.product.select
            ? applySelect(prod, include.product.select)
            : prod;
      }
    }

    if (modelName === "user") {
      if (include._count?.select) {
        result._count = {
          orders: store.orders.filter((o) => o.userId === record.id).length,
          addresses: store.addresses.filter((a) => a.userId === record.id).length,
        };
      }
    }
  }

  if (select) {
    result = applySelect(result, select);
  }

  return result;
}

function applyMutationData(target: any, data: Record<string, any>) {
  for (const [k, v] of Object.entries(data)) {
    if (v && typeof v === "object" && !Array.isArray(v) && !(v instanceof Date)) {
      if ("increment" in v) {
        target[k] = Number(target[k] || 0) + Number(v.increment);
        continue;
      }
      if ("decrement" in v) {
        target[k] = Number(target[k] || 0) - Number(v.decrement);
        continue;
      }
    }
    target[k] = v;
  }
  if ("updatedAt" in target) target.updatedAt = new Date();
}

function createModelDelegate<K extends keyof MemoryStore, R = any>(
  tableKey: K,
  modelName: string
) {
  return {
    async findMany(args: any = {}): Promise<R[]> {
      const store = getStore();
      let list = (store[tableKey] as any[]).filter((r) =>
        matchesWhere(r, args.where, store, modelName)
      );
      if (args.orderBy) list = sortRecords(list, args.orderBy);
      if (args.skip) list = list.slice(args.skip);
      if (args.take) list = list.slice(0, args.take);
      return list.map((r) => hydrate(r, modelName, args, store));
    },

    async findUnique(args: any): Promise<R | null> {
      const store = getStore();
      const found = (store[tableKey] as any[]).find((r) =>
        matchesWhere(r, args.where, store, modelName)
      );
      return found ? hydrate(found, modelName, args, store) : null;
    },

    async findFirst(args: any = {}): Promise<R | null> {
      const store = getStore();
      let list = (store[tableKey] as any[]).filter((r) =>
        matchesWhere(r, args.where, store, modelName)
      );
      if (args.orderBy) list = sortRecords(list, args.orderBy);
      return list[0] ? hydrate(list[0], modelName, args, store) : null;
    },

    async count(args: any = {}): Promise<number> {
      const store = getStore();
      return (store[tableKey] as any[]).filter((r) =>
        matchesWhere(r, args.where, store, modelName)
      ).length;
    },

    async create(args: any): Promise<R> {
      const store = getStore();
      const now = new Date();
      const data = { ...args.data };
      const id = data.id || nextId(modelName);

      // Extract nested creates for Product and Order
      const nestedImages = data.images?.create;
      const nestedVariants = data.variants?.create;
      const nestedItems = data.items?.create;
      const nestedPayments = data.payments?.create;
      delete data.images;
      delete data.variants;
      delete data.items;
      delete data.payments;

      const record: any = {
        id,
        ...data,
        createdAt: data.createdAt || now,
        updatedAt: data.updatedAt || now,
      };

      // Defaults for common models
      if (modelName === "product") {
        record.isActive = record.isActive ?? true;
        record.isFeatured = record.isFeatured ?? false;
        record.isNewArrival = record.isNewArrival ?? false;
        record.isBestseller = record.isBestseller ?? false;
        record.isSampleSeed = record.isSampleSeed ?? false;
        record.compareAtCents = record.compareAtCents ?? null;
        record.subtitle = record.subtitle ?? null;
        record.materials = record.materials ?? null;
        record.careInstructions = record.careInstructions ?? null;
        record.specifications = record.specifications ?? [];
        record.priceOverrides = record.priceOverrides ?? {};
        record.brandId = record.brandId ?? null;
        record.subBrandId = record.subBrandId ?? null;
      }
      if (modelName === "coupon") {
        record.usedCount = record.usedCount ?? 0;
        record.minOrderCents = record.minOrderCents ?? 0;
        record.maxUses = record.maxUses ?? null;
        record.expiresAt = record.expiresAt ?? null;
      }

      (store[tableKey] as any[]).push(record);

      if (modelName === "product" && Array.isArray(nestedImages)) {
        nestedImages.forEach((img: any, idx: number) => {
          store.productImages.push({
            id: nextId("img"),
            productId: id,
            url: img.url,
            alt: img.alt || record.name,
            sortOrder: img.sortOrder ?? idx,
            isHover: Boolean(img.isHover),
          });
        });
      }

      if (modelName === "product" && Array.isArray(nestedVariants)) {
        nestedVariants.forEach((v: any) => {
          store.productVariants.push({
            id: nextId("var"),
            productId: id,
            sku: v.sku,
            colorName: v.colorName,
            colorHex: v.colorHex || "#0B0B0B",
            size: v.size,
            priceCents: v.priceCents ?? null,
            stock: v.stock ?? 0,
            lowStockThreshold: v.lowStockThreshold ?? 5,
            createdAt: now,
            updatedAt: now,
          });
        });
      }

      if (modelName === "order" && Array.isArray(nestedItems)) {
        nestedItems.forEach((item: any) => {
          store.orderItems.push({
            id: nextId("oi"),
            orderId: id,
            ...item,
          });
        });
      }

      if (modelName === "order" && Array.isArray(nestedPayments)) {
        nestedPayments.forEach((pay: any) => {
          store.payments.push({
            id: nextId("pay"),
            orderId: id,
            currency: pay.currency || "USD",
            rawPayload: pay.rawPayload || null,
            createdAt: now,
            ...pay,
          });
        });
      }

      return hydrate(record, modelName, args, store);
    },

    async update(args: any): Promise<any> {
      const store = getStore();
      const found = (store[tableKey] as any[]).find((r) =>
        matchesWhere(r, args.where, store, modelName)
      );
      if (!found) throw new Error(`${modelName} record not found`);
      applyMutationData(found, args.data);
      return hydrate(found, modelName, args, store);
    },

    async updateMany(args: any): Promise<{ count: number }> {
      const store = getStore();
      const matches = (store[tableKey] as any[]).filter((r) =>
        matchesWhere(r, args.where, store, modelName)
      );
      matches.forEach((m) => applyMutationData(m, args.data));
      return { count: matches.length };
    },

    async upsert(args: any): Promise<any> {
      const store = getStore();
      const found = (store[tableKey] as any[]).find((r) =>
        matchesWhere(r, args.where, store, modelName)
      );
      if (found) {
        applyMutationData(found, args.update);
        return hydrate(found, modelName, args, store);
      }
      return this.create({ data: args.create });
    },

    async deleteMany(args: any = {}): Promise<{ count: number }> {
      const store = getStore();
      const arr = store[tableKey] as any[];
      const before = arr.length;
      (store as any)[tableKey] = arr.filter(
        (r) => !matchesWhere(r, args.where, store, modelName)
      );
      return { count: before - (store[tableKey] as any[]).length };
    },
  };
}

const prismaFacade = {
  user: createModelDelegate<"users", HydratedUser>("users", "user"),
  address: createModelDelegate<"addresses", AddressRecord>("addresses", "address"),
  brand: createModelDelegate<"brands", HydratedBrand>("brands", "brand"),
  subBrand: createModelDelegate<"subBrands", SubBrandRecord>("subBrands", "subBrand"),
  attribute: createModelDelegate<"attributes", AttributeRecord>("attributes", "attribute"),
  region: createModelDelegate<"regions", RegionConfigRecord>("regions", "region"),
  paymentGateway: createModelDelegate<"paymentGateways", PaymentGatewayRecord>("paymentGateways", "paymentGateway"),
  category: createModelDelegate<"categories", HydratedCategory>("categories", "category"),
  product: createModelDelegate<"products", HydratedProduct>("products", "product"),
  productVariant: createModelDelegate<"productVariants", HydratedVariant>("productVariants", "productVariant"),
  productImage: createModelDelegate<"productImages", ProductImageRecord>("productImages", "productImage"),
  collection: createModelDelegate<"collections", HydratedCollection>("collections", "collection"),
  collectionProduct: createModelDelegate<"collectionProducts", CollectionProductRecord>("collectionProducts", "collectionProduct"),
  order: createModelDelegate<"orders", HydratedOrder>("orders", "order"),
  orderItem: createModelDelegate<"orderItems", OrderItemRecord>("orderItems", "orderItem"),
  payment: createModelDelegate<"payments", HydratedPayment>("payments", "payment"),
  refund: createModelDelegate<"refunds", HydratedRefund>("refunds", "refund"),
  coupon: createModelDelegate<"coupons", CouponRecord>("coupons", "coupon"),
  shippingMethod: createModelDelegate<"shippingMethods", ShippingMethodRecord>("shippingMethods", "shippingMethod"),
  returnRequest: createModelDelegate<"returnRequests", HydratedReturnRequest>("returnRequests", "returnRequest"),
  review: createModelDelegate<"reviews", HydratedReview>("reviews", "review"),
  cmsPage: createModelDelegate<"cmsPages", CmsPageRecord>("cmsPages", "cmsPage"),
  newsletterSubscriber: createModelDelegate<"newsletterSubscribers", NewsletterSubscriberRecord>("newsletterSubscribers", "newsletterSubscriber"),
  contactMessage: createModelDelegate<"contactMessages", ContactMessageRecord>("contactMessages", "contactMessage"),
  auditLog: createModelDelegate<"auditLogs", AuditLogRecord>("auditLogs", "auditLog"),

  async $transaction<T>(input: ((tx: any) => Promise<T>) | Promise<any>[]): Promise<T> {
    if (typeof input === "function") {
      return input(prismaFacade);
    }
    return Promise.all(input) as unknown as T;
  },
};

export const prisma = prismaFacade;
