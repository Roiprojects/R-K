import bcrypt from "bcryptjs";

export interface UserRecord {
  id: string;
  email: string;
  passwordHash: string;
  name: string;
  phone: string | null;
  role: string;
  marketingOptIn: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface AddressRecord {
  id: string;
  userId: string;
  label: string;
  fullName: string;
  line1: string;
  line2: string | null;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone: string;
  isDefault: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface CategoryRecord {
  id: string;
  name: string;
  slug: string;
  fullPath: string;
  description: string | null;
  image: string | null;
  parentId: string | null;
  level: number;
  sortOrder: number;
  trademarkRef: string | null;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProductRecord {
  id: string;
  name: string;
  slug: string;
  sku: string;
  subtitle: string | null;
  description: string;
  materials: string | null;
  careInstructions: string | null;
  priceCents: number;
  compareAtCents: number | null;
  isFeatured: boolean;
  isNewArrival: boolean;
  isBestseller: boolean;
  isActive: boolean;
  isSampleSeed: boolean;
  categoryId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProductVariantRecord {
  id: string;
  productId: string;
  sku: string;
  colorName: string;
  colorHex: string;
  size: string;
  priceCents: number | null;
  stock: number;
  lowStockThreshold: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProductImageRecord {
  id: string;
  productId: string;
  url: string;
  alt: string;
  sortOrder: number;
  isHover: boolean;
}

export interface CollectionRecord {
  id: string;
  name: string;
  slug: string;
  type: string;
  subtitle: string | null;
  description: string;
  heroImage: string;
  isFeatured: boolean;
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface CollectionProductRecord {
  id: string;
  collectionId: string;
  productId: string;
  sortOrder: number;
}

export interface OrderRecord {
  id: string;
  orderNumber: string;
  userId: string | null;
  guestEmail: string | null;
  status: string;
  paymentStatus: string;
  paymentProvider: string;
  paymentIntentId: string | null;
  subtotalCents: number;
  discountCents: number;
  shippingCents: number;
  totalCents: number;
  couponCode: string | null;
  shippingMethodName: string;
  trackingNumber: string | null;
  shippingName: string;
  shippingPhone: string;
  shippingLine1: string;
  shippingLine2: string | null;
  shippingCity: string;
  shippingState: string;
  shippingPostal: string;
  shippingCountry: string;
  notes: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface OrderItemRecord {
  id: string;
  orderId: string;
  productId: string;
  variantId: string | null;
  productName: string;
  variantLabel: string;
  sku: string;
  unitPriceCents: number;
  quantity: number;
  imageUrl: string;
}

export interface PaymentRecord {
  id: string;
  orderId: string;
  provider: string;
  providerRef: string;
  amountCents: number;
  currency: string;
  status: string;
  rawPayload: string | null;
  createdAt: Date;
}

export interface RefundRecord {
  id: string;
  orderId: string;
  amountCents: number;
  reason: string;
  status: string;
  processedBy: string | null;
  createdAt: Date;
}

export interface CouponRecord {
  id: string;
  code: string;
  description: string;
  discountType: string;
  discountValue: number;
  minOrderCents: number;
  maxUses: number | null;
  usedCount: number;
  isActive: boolean;
  expiresAt: Date | null;
  createdAt: Date;
}

export interface ShippingMethodRecord {
  id: string;
  name: string;
  description: string;
  rateCents: number;
  freeOverCents: number | null;
  estimatedDays: string;
  regions: string;
  isActive: boolean;
}

export interface ReturnRequestRecord {
  id: string;
  orderId: string;
  userId: string;
  reason: string;
  details: string | null;
  status: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ReviewRecord {
  id: string;
  productId: string;
  userId: string | null;
  authorName: string;
  rating: number;
  title: string;
  body: string;
  isApproved: boolean;
  isVerified: boolean;
  createdAt: Date;
}

export interface CmsPageRecord {
  id: string;
  slug: string;
  title: string;
  category: string;
  excerpt: string | null;
  content: string;
  isDraft: boolean;
  updatedAt: Date;
}

export interface NewsletterSubscriberRecord {
  id: string;
  email: string;
  consentGiven: boolean;
  createdAt: Date;
}

export interface ContactMessageRecord {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  subject: string;
  message: string;
  status: string;
  createdAt: Date;
}

export interface AuditLogRecord {
  id: string;
  actorId: string | null;
  actorEmail: string;
  action: string;
  entityType: string;
  entityId: string | null;
  details: string | null;
  createdAt: Date;
}

export interface MemoryStore {
  users: UserRecord[];
  addresses: AddressRecord[];
  categories: CategoryRecord[];
  products: ProductRecord[];
  productVariants: ProductVariantRecord[];
  productImages: ProductImageRecord[];
  collections: CollectionRecord[];
  collectionProducts: CollectionProductRecord[];
  orders: OrderRecord[];
  orderItems: OrderItemRecord[];
  payments: PaymentRecord[];
  refunds: RefundRecord[];
  coupons: CouponRecord[];
  shippingMethods: ShippingMethodRecord[];
  returnRequests: ReturnRequestRecord[];
  reviews: ReviewRecord[];
  cmsPages: CmsPageRecord[];
  newsletterSubscribers: NewsletterSubscriberRecord[];
  contactMessages: ContactMessageRecord[];
  auditLogs: AuditLogRecord[];
}

const DEPARTMENT_HIERARCHY = [
  {
    name: "Clothing",
    slug: "clothing",
    description: "Tailored outerwear, supple leather jackets, fluid silk silhouettes, and enduring wardrobe foundations.",
    image: "/images/cat-clothing.jpg",
    trademarkRef: "Class 25",
    groups: [
      {
        name: "Men",
        slug: "men",
        subcategories: [
          { name: "T-Shirts", slug: "t-shirts" },
          { name: "Shirts", slug: "shirts" },
          { name: "Leather Jackets", slug: "leather-jackets" },
          { name: "Trousers", slug: "trousers" },
          { name: "Jeans", slug: "jeans" },
          { name: "Coats", slug: "coats" },
        ],
      },
      {
        name: "Women",
        slug: "women",
        subcategories: [
          { name: "Tops", slug: "tops" },
          { name: "Dresses", slug: "dresses" },
          { name: "Leather Jackets", slug: "leather-jackets" },
          { name: "Skirts", slug: "skirts" },
          { name: "Trousers", slug: "trousers" },
          { name: "Knitwear", slug: "knitwear" },
        ],
      },
      {
        name: "Unisex",
        slug: "unisex",
        subcategories: [
          { name: "T-Shirts", slug: "t-shirts" },
          { name: "Hoodies", slug: "hoodies" },
          { name: "Jackets", slug: "jackets" },
        ],
      },
    ],
  },
  {
    name: "Footwear",
    slug: "footwear",
    description: "Sculpted calfskin boots, refined loafers, formal silhouettes, and understated everyday footwear.",
    image: "/images/cat-footwear.jpg",
    trademarkRef: "Class 25",
    groups: [
      {
        name: "Men",
        slug: "men",
        subcategories: [
          { name: "Formal Shoes", slug: "formal-shoes" },
          { name: "Loafers", slug: "loafers" },
          { name: "Boots", slug: "boots" },
          { name: "Sneakers", slug: "sneakers" },
          { name: "Sandals", slug: "sandals" },
        ],
      },
      {
        name: "Women",
        slug: "women",
        subcategories: [
          { name: "Heels", slug: "heels" },
          { name: "Flats", slug: "flats" },
          { name: "Boots", slug: "boots" },
          { name: "Sneakers", slug: "sneakers" },
          { name: "Sandals", slug: "sandals" },
        ],
      },
      {
        name: "Unisex",
        slug: "unisex",
        subcategories: [
          { name: "Casual Shoes", slug: "casual-shoes" },
          { name: "Sneakers", slug: "sneakers" },
        ],
      },
    ],
  },
  {
    name: "Leather Goods",
    slug: "leather-goods",
    description: "Architectural handbags, small leather essentials, travel companions, and hand-finished belts.",
    image: "/images/cat-leather-goods.jpg",
    trademarkRef: "Class 18",
    groups: [
      {
        name: "Bags",
        slug: "bags",
        subcategories: [
          { name: "Handbags", slug: "handbags" },
          { name: "Shoulder Bags", slug: "shoulder-bags" },
          { name: "Tote Bags", slug: "tote-bags" },
          { name: "Crossbody Bags", slug: "crossbody-bags" },
          { name: "Backpacks", slug: "backpacks" },
        ],
      },
      {
        name: "Small Leather Goods",
        slug: "small-leather-goods",
        subcategories: [
          { name: "Wallets", slug: "wallets" },
          { name: "Cardholders", slug: "cardholders" },
          { name: "Purses", slug: "purses" },
          { name: "Keyholders", slug: "keyholders" },
        ],
      },
      {
        name: "Travel",
        slug: "travel",
        subcategories: [
          { name: "Travel Bags", slug: "travel-bags" },
          { name: "Luggage", slug: "luggage" },
          { name: "Duffel Bags", slug: "duffel-bags" },
        ],
      },
      {
        name: "Belts",
        slug: "belts",
        subcategories: [
          { name: "Leather Belts", slug: "leather-belts" },
          { name: "Fashion Belts", slug: "fashion-belts" },
        ],
      },
    ],
  },
  {
    name: "Textiles",
    slug: "textiles",
    description: "Fine woven fabrics, serene home linens, cashmere throws, and tactile interior textiles.",
    image: "/images/cat-textiles.jpg",
    trademarkRef: "Class 24",
    groups: [
      {
        name: "Fabrics",
        slug: "fabrics",
        subcategories: [
          { name: "Cotton", slug: "cotton" },
          { name: "Silk", slug: "silk" },
          { name: "Linen", slug: "linen" },
          { name: "Blended Fabrics", slug: "blended-fabrics" },
        ],
      },
      {
        name: "Home Textiles",
        slug: "home-textiles",
        subcategories: [
          { name: "Bedsheets", slug: "bedsheets" },
          { name: "Cushion Covers", slug: "cushion-covers" },
          { name: "Throws", slug: "throws" },
          { name: "Blankets", slug: "blankets" },
        ],
      },
      {
        name: "Other Textiles",
        slug: "other-textiles",
        subcategories: [
          { name: "Towels", slug: "towels" },
          { name: "Table Linen", slug: "table-linen" },
          { name: "Fabric Accessories", slug: "fabric-accessories" },
        ],
      },
    ],
  },
  {
    name: "Accessories",
    slug: "accessories",
    description: "Sculptural jewellery, silk scarves, eyewear, timepieces, and delicate hair adornments.",
    image: "/images/cat-accessories.jpg",
    trademarkRef: "Classes 14, 25, 26",
    groups: [
      {
        name: "Jewellery",
        slug: "jewellery",
        subcategories: [
          { name: "Earrings", slug: "earrings" },
          { name: "Necklaces", slug: "necklaces" },
          { name: "Bracelets", slug: "bracelets" },
          { name: "Rings", slug: "rings" },
        ],
      },
      {
        name: "Fashion Accessories",
        slug: "fashion-accessories",
        subcategories: [
          { name: "Scarves", slug: "scarves" },
          { name: "Sunglasses", slug: "sunglasses" },
          { name: "Hats", slug: "hats" },
          { name: "Watches", slug: "watches" },
        ],
      },
      {
        name: "Hair Accessories",
        slug: "hair-accessories",
        subcategories: [
          { name: "Hair Clips", slug: "hair-clips" },
          { name: "Hair Bands", slug: "hair-bands" },
          { name: "Decorative Hair Accessories", slug: "decorative-hair-accessories" },
        ],
      },
    ],
  },
];

export function createInitialStore(): MemoryStore {
  const now = new Date("2026-11-29T10:00:00Z");

  // Users (pre-hashed demo credentials)
  const adminUser: UserRecord = {
    id: "user_admin_1",
    email: "admin@rkatelier.com",
    passwordHash: bcrypt.hashSync("Admin@RK2026!", 10),
    name: "Atelier Director",
    phone: "+1 (000) 000-0001",
    role: "SUPER_ADMIN",
    marketingOptIn: false,
    createdAt: now,
    updatedAt: now,
  };

  const customerUser: UserRecord = {
    id: "user_client_1",
    email: "client@rkatelier.com",
    passwordHash: bcrypt.hashSync("Client@RK2026!", 10),
    name: "Eleanor Vance",
    phone: "+1 (000) 000-0102",
    role: "CUSTOMER",
    marketingOptIn: true,
    createdAt: now,
    updatedAt: now,
  };

  const addresses: AddressRecord[] = [
    {
      id: "addr_1",
      userId: customerUser.id,
      label: "Primary Residence",
      fullName: "Eleanor Vance",
      line1: "420 Mercer Avenue",
      line2: "Suite 8B",
      city: "New York",
      state: "NY",
      postalCode: "10013",
      country: "United States",
      phone: "+1 (000) 000-0102",
      isDefault: true,
      createdAt: now,
      updatedAt: now,
    },
  ];

  // Categories
  const categories: CategoryRecord[] = [];
  const catByPath = new Map<string, string>();
  let catSeq = 1;
  let deptOrder = 0;

  for (const dept of DEPARTMENT_HIERARCHY) {
    deptOrder += 1;
    const deptId = `cat_${catSeq++}`;
    categories.push({
      id: deptId,
      name: dept.name,
      slug: dept.slug,
      fullPath: dept.slug,
      description: dept.description,
      image: dept.image,
      parentId: null,
      level: 0,
      sortOrder: deptOrder,
      trademarkRef: dept.trademarkRef,
      isActive: true,
      createdAt: now,
      updatedAt: now,
    });
    catByPath.set(dept.slug, deptId);

    let groupOrder = 0;
    for (const group of dept.groups) {
      groupOrder += 1;
      const groupId = `cat_${catSeq++}`;
      const groupPath = `${dept.slug}/${group.slug}`;
      categories.push({
        id: groupId,
        name: group.name,
        slug: `${dept.slug}-${group.slug}`,
        fullPath: groupPath,
        description: `${group.name} in ${dept.name}`,
        image: null,
        parentId: deptId,
        level: 1,
        sortOrder: groupOrder,
        trademarkRef: null,
        isActive: true,
        createdAt: now,
        updatedAt: now,
      });
      catByPath.set(groupPath, groupId);

      let subOrder = 0;
      for (const sub of group.subcategories) {
        subOrder += 1;
        const subId = `cat_${catSeq++}`;
        const subPath = `${dept.slug}/${group.slug}/${sub.slug}`;
        categories.push({
          id: subId,
          name: sub.name,
          slug: `${dept.slug}-${group.slug}-${sub.slug}`,
          fullPath: subPath,
          description: `Curated ${sub.name.toLowerCase()} from R & K ATELIER.`,
          image: null,
          parentId: groupId,
          level: 2,
          sortOrder: subOrder,
          trademarkRef: null,
          isActive: true,
          createdAt: now,
          updatedAt: now,
        });
        catByPath.set(subPath, subId);
      }
    }
  }

  // Products, Variants, Images
  const products: ProductRecord[] = [];
  const productVariants: ProductVariantRecord[] = [];
  const productImages: ProductImageRecord[] = [];
  const productIdBySlug = new Map<string, string>();

  const rawProducts = [
    {
      name: "Atelier Leather Jacket",
      slug: "atelier-leather-jacket",
      sku: "RK-CL-001",
      subtitle: "Tailored obsidian lambskin silhouette",
      description:
        "Cut with architectural precision from supple full-grain obsidian leather. Designed with a clean minimal collar, concealed tonal fastenings, and a fluid satin lining for effortless drape across seasons.",
      materials: "Full-grain leather exterior, satin lining (sample specification pending confirmation).",
      careInstructions: "Specialist leather clean only. Store on a wide-shouldered wooden hanger away from direct sunlight.",
      priceCents: 89000,
      isFeatured: true,
      isNewArrival: true,
      isBestseller: true,
      categoryPath: "clothing/women/leather-jackets",
      images: [
        { url: "/images/prod-leather-jacket.jpg", alt: "Atelier Leather Jacket in Obsidian Black", isHover: false },
        { url: "/images/hero-1.jpg", alt: "Atelier Leather Jacket editorial view", isHover: true },
      ],
      variants: [
        { sku: "RK-CL-001-BLK-XS", colorName: "Obsidian Black", colorHex: "#0B0B0B", size: "XS", stock: 6 },
        { sku: "RK-CL-001-BLK-S", colorName: "Obsidian Black", colorHex: "#0B0B0B", size: "S", stock: 9 },
        { sku: "RK-CL-001-BLK-M", colorName: "Obsidian Black", colorHex: "#0B0B0B", size: "M", stock: 8 },
        { sku: "RK-CL-001-BLK-L", colorName: "Obsidian Black", colorHex: "#0B0B0B", size: "L", stock: 4 },
        { sku: "RK-CL-001-ESP-M", colorName: "Espresso Brown", colorHex: "#302018", size: "M", stock: 3 },
      ],
    },
    {
      name: "The 2AM Structured Handbag",
      slug: "the-2am-structured-handbag",
      sku: "RK-LG-001",
      subtitle: "Architectural top-handle calfskin bag",
      description:
        "A signature structured top-handle silhouette crafted in smooth obsidian leather with restrained champagne-gold hardware. Sized for day-to-evening poise with an organised suede-lined interior.",
      materials: "Structured leather exterior, brushed champagne-tone metal clasp.",
      careInstructions: "Wipe gently with a soft dry cloth. Store in the supplied dust bag stuffed lightly with acid-free tissue.",
      priceCents: 56000,
      isFeatured: true,
      isNewArrival: true,
      isBestseller: true,
      categoryPath: "leather-goods/bags/handbags",
      images: [
        { url: "/images/prod-handbag.jpg", alt: "The 2AM Structured Handbag in Obsidian Black", isHover: false },
        { url: "/images/cat-leather-goods.jpg", alt: "Structured Handbag editorial view", isHover: true },
      ],
      variants: [
        { sku: "RK-LG-001-BLK-OS", colorName: "Obsidian Black", colorHex: "#0B0B0B", size: "One Size", stock: 12 },
        { sku: "RK-LG-001-ESP-OS", colorName: "Espresso Brown", colorHex: "#302018", size: "One Size", stock: 7 },
      ],
    },
    {
      name: "Heritage Bifold Leather Wallet",
      slug: "heritage-bifold-leather-wallet",
      sku: "RK-LG-002",
      subtitle: "Slim espresso full-grain leather",
      description:
        "Refined proportions in deep espresso-brown leather finished with fine tonal saddle stitching. Features six card slots, two slip pockets, and a full-length bill compartment.",
      materials: "Full-grain leather, waxed tonal thread.",
      careInstructions: "Condition sparingly with neutral leather balm. Avoid prolonged exposure to moisture.",
      priceCents: 19500,
      isFeatured: true,
      isNewArrival: false,
      isBestseller: true,
      categoryPath: "leather-goods/small-leather-goods/wallets",
      images: [
        { url: "/images/prod-wallet.jpg", alt: "Heritage Bifold Leather Wallet in Espresso Brown", isHover: false },
        { url: "/images/craftsmanship-main.jpg", alt: "Leather stitching detail", isHover: true },
      ],
      variants: [
        { sku: "RK-LG-002-ESP-OS", colorName: "Espresso Brown", colorHex: "#302018", size: "One Size", stock: 18 },
        { sku: "RK-LG-002-BLK-OS", colorName: "Obsidian Black", colorHex: "#0B0B0B", size: "One Size", stock: 14 },
      ],
    },
    {
      name: "Sculpted Gold Hoop Earrings",
      slug: "sculpted-gold-hoop-earrings",
      sku: "RK-AC-001",
      subtitle: "Brushed antique champagne-gold finish",
      description:
        "Understated architectural hoops with a softly contoured profile and warm brushed champagne-gold finish. Engineered for featherlight comfort from morning to midnight.",
      materials: "Champagne-gold plated precious metal (sample specification pending confirmation).",
      careInstructions: "Remove before bathing or applying fragrance. Polish gently with a dry jewellery cloth.",
      priceCents: 12000,
      isFeatured: true,
      isNewArrival: true,
      isBestseller: true,
      categoryPath: "accessories/jewellery/earrings",
      images: [
        { url: "/images/prod-earrings.jpg", alt: "Sculpted Gold Hoop Earrings", isHover: false },
        { url: "/images/cat-accessories.jpg", alt: "Sculpted Gold Hoop Earrings editorial styling", isHover: true },
      ],
      variants: [
        { sku: "RK-AC-001-GLD-OS", colorName: "Champagne Gold", colorHex: "#D4BE8C", size: "One Size", stock: 22 },
      ],
    },
    {
      name: "The Corridor Ankle Boots",
      slug: "the-corridor-ankle-boots",
      sku: "RK-FW-001",
      subtitle: "Structured obsidian calfskin heeled boot",
      description:
        "Defined by a sharp square-almond toe and a balanced architectural block heel, The Corridor Boots pair sculpted obsidian leather with a supple glove-fit ankle shaft.",
      materials: "Smooth calfskin upper, leather lining and outsole.",
      careInstructions: "Brush clean after wear and store with cedar shoe trees.",
      priceCents: 64000,
      isFeatured: true,
      isNewArrival: true,
      isBestseller: true,
      categoryPath: "footwear/women/boots",
      images: [
        { url: "/images/prod-boots.jpg", alt: "The Corridor Ankle Boots in Obsidian Black", isHover: false },
        { url: "/images/cat-footwear.jpg", alt: "Ankle Boots editorial view", isHover: true },
      ],
      variants: [
        { sku: "RK-FW-001-BLK-37", colorName: "Obsidian Black", colorHex: "#0B0B0B", size: "EU 37", stock: 5 },
        { sku: "RK-FW-001-BLK-38", colorName: "Obsidian Black", colorHex: "#0B0B0B", size: "EU 38", stock: 8 },
        { sku: "RK-FW-001-BLK-39", colorName: "Obsidian Black", colorHex: "#0B0B0B", size: "EU 39", stock: 6 },
        { sku: "RK-FW-001-BLK-40", colorName: "Obsidian Black", colorHex: "#0B0B0B", size: "EU 40", stock: 4 },
      ],
    },
    {
      name: "The Elevator Bias-Cut Silk Dress",
      slug: "the-elevator-silk-dress",
      sku: "RK-CL-002",
      subtitle: "Fluid espresso-bronze evening satin",
      description:
        "Cut on the bias for a liquid drape that moves effortlessly with the body. Crafted in lustrous espresso-bronze silk satin with minimal straps and a softly skimming silhouette.",
      materials: "100% silk satin (sample specification pending confirmation).",
      careInstructions: "Dry clean only. Steam lightly on reverse side.",
      priceCents: 72000,
      isFeatured: false,
      isNewArrival: true,
      isBestseller: false,
      categoryPath: "clothing/women/dresses",
      images: [
        { url: "/images/prod-silk-dress.jpg", alt: "The Elevator Bias-Cut Silk Dress", isHover: false },
        { url: "/images/cat-textiles.jpg", alt: "Silk satin drape detail", isHover: true },
      ],
      variants: [
        { sku: "RK-CL-002-BRZ-XS", colorName: "Espresso Bronze", colorHex: "#50382B", size: "XS", stock: 4 },
        { sku: "RK-CL-002-BRZ-S", colorName: "Espresso Bronze", colorHex: "#50382B", size: "S", stock: 7 },
        { sku: "RK-CL-002-BRZ-M", colorName: "Espresso Bronze", colorHex: "#50382B", size: "M", stock: 5 },
        { sku: "RK-CL-002-BRZ-L", colorName: "Espresso Bronze", colorHex: "#50382B", size: "L", stock: 2 },
      ],
    },
    {
      name: "Atelier Cashmere & Silk Throw",
      slug: "atelier-cashmere-silk-throw",
      sku: "RK-TX-001",
      subtitle: "Warm ivory & muted taupe woven textile",
      description:
        "Loomed for quiet warmth and luminous softness, this generously proportioned throw pairs warm ivory with muted taupe in a refined herringbone weave finished with delicate hand-knotted fringe.",
      materials: "Cashmere and silk blend (sample specification pending confirmation).",
      careInstructions: "Dry clean only. Air flat after use.",
      priceCents: 38000,
      isFeatured: true,
      isNewArrival: true,
      isBestseller: false,
      categoryPath: "textiles/home-textiles/throws",
      images: [
        { url: "/images/prod-cashmere-throw.jpg", alt: "Atelier Cashmere & Silk Throw", isHover: false },
        { url: "/images/cat-textiles.jpg", alt: "Woven textile macro texture", isHover: true },
      ],
      variants: [
        { sku: "RK-TX-001-IVR-OS", colorName: "Warm Ivory", colorHex: "#F3F0E9", size: "140 × 200 cm", stock: 10 },
        { sku: "RK-TX-001-TAU-OS", colorName: "Muted Taupe", colorHex: "#A79B8B", size: "140 × 200 cm", stock: 6 },
      ],
    },
    {
      name: "Nocturne Espresso Leather Belt",
      slug: "nocturne-espresso-leather-belt",
      sku: "RK-LG-003",
      subtitle: "Hand-burnished leather with antique gold buckle",
      description:
        "Cut from a single strap of espresso-brown full-grain leather with hand-painted edges and a minimalist rectangular buckle in brushed antique champagne-gold.",
      materials: "Full-grain leather, solid brass buckle with antique gold finish.",
      careInstructions: "Roll loosely when travelling; wipe with a dry soft cloth.",
      priceCents: 24000,
      isFeatured: false,
      isNewArrival: false,
      isBestseller: true,
      categoryPath: "leather-goods/belts/leather-belts",
      images: [
        { url: "/images/prod-belt.jpg", alt: "Nocturne Espresso Leather Belt", isHover: false },
        { url: "/images/leather-texture.jpg", alt: "Full-grain leather texture", isHover: true },
      ],
      variants: [
        { sku: "RK-LG-003-ESP-85", colorName: "Espresso Brown", colorHex: "#302018", size: "85 cm", stock: 9 },
        { sku: "RK-LG-003-ESP-95", colorName: "Espresso Brown", colorHex: "#302018", size: "95 cm", stock: 11 },
        { sku: "RK-LG-003-BLK-95", colorName: "Obsidian Black", colorHex: "#0B0B0B", size: "95 cm", stock: 8 },
      ],
    },
    {
      name: "Obsidian Tailored Wool Overcoat",
      slug: "obsidian-tailored-wool-overcoat",
      sku: "RK-CL-003",
      subtitle: "Architectural double-faced overcoat",
      description:
        "A commanding full-length silhouette with structured shoulders, clean notched lapels, and deep welt pockets. Designed to layer seamlessly over knitwear or evening tailoring.",
      materials: "Double-faced wool blend (sample specification pending confirmation).",
      careInstructions: "Dry clean only. Steam gently to refresh.",
      priceCents: 115000,
      isFeatured: true,
      isNewArrival: true,
      isBestseller: false,
      categoryPath: "clothing/men/coats",
      images: [
        { url: "/images/cat-clothing.jpg", alt: "Obsidian Tailored Wool Overcoat", isHover: false },
        { url: "/images/prod-leather-jacket.jpg", alt: "Outerwear silhouette detail", isHover: true },
      ],
      variants: [
        { sku: "RK-CL-003-BLK-S", colorName: "Obsidian Black", colorHex: "#0B0B0B", size: "S", stock: 5 },
        { sku: "RK-CL-003-BLK-M", colorName: "Obsidian Black", colorHex: "#0B0B0B", size: "M", stock: 7 },
        { sku: "RK-CL-003-BLK-L", colorName: "Obsidian Black", colorHex: "#0B0B0B", size: "L", stock: 4 },
        { sku: "RK-CL-003-BLK-XL", colorName: "Obsidian Black", colorHex: "#0B0B0B", size: "XL", stock: 2 },
      ],
    },
    {
      name: "Atelier Chelsea Calfskin Boots",
      slug: "atelier-chelsea-calfskin-boots",
      sku: "RK-FW-002",
      subtitle: "Classic men's Goodyear-welted Chelsea silhouette",
      description:
        "Timeless obsidian calfskin Chelsea boots crafted with tonal elasticated gussets, a refined stacked heel, and a durable leather sole built to age with distinction.",
      materials: "Box calfskin upper, full leather lining.",
      careInstructions: "Polish with black cream polish and store with shoe trees.",
      priceCents: 68000,
      isFeatured: false,
      isNewArrival: true,
      isBestseller: true,
      categoryPath: "footwear/men/boots",
      images: [
        { url: "/images/cat-footwear.jpg", alt: "Atelier Chelsea Calfskin Boots", isHover: false },
        { url: "/images/prod-boots.jpg", alt: "Calfskin boots detail", isHover: true },
      ],
      variants: [
        { sku: "RK-FW-002-BLK-41", colorName: "Obsidian Black", colorHex: "#0B0B0B", size: "EU 41", stock: 6 },
        { sku: "RK-FW-002-BLK-42", colorName: "Obsidian Black", colorHex: "#0B0B0B", size: "EU 42", stock: 9 },
        { sku: "RK-FW-002-BLK-43", colorName: "Obsidian Black", colorHex: "#0B0B0B", size: "EU 43", stock: 7 },
        { sku: "RK-FW-002-BLK-44", colorName: "Obsidian Black", colorHex: "#0B0B0B", size: "EU 44", stock: 3 },
      ],
    },
    {
      name: "Midnight Satin Silk Fabric Length",
      slug: "midnight-satin-silk-fabric",
      sku: "RK-TX-002",
      subtitle: "Lustrous warm champagne-taupe drape",
      description:
        "An exquisite atelier-grade silk satin textile defined by its liquid sheen and supple weight. Supplied in 2-metre tailored lengths for bespoke dressmaking and interior accents.",
      materials: "Pure mulberry silk satin (sample specification pending confirmation).",
      careInstructions: "Dry clean only.",
      priceCents: 29000,
      isFeatured: false,
      isNewArrival: true,
      isBestseller: false,
      categoryPath: "textiles/fabrics/silk",
      images: [
        { url: "/images/cat-textiles.jpg", alt: "Midnight Satin Silk Fabric", isHover: false },
        { url: "/images/prod-cashmere-throw.jpg", alt: "Textile texture detail", isHover: true },
      ],
      variants: [
        { sku: "RK-TX-002-CHP-2M", colorName: "Champagne Taupe", colorHex: "#A79B8B", size: "2 Metres", stock: 15 },
      ],
    },
    {
      name: "Espresso Atelier Tote Bag",
      slug: "espresso-atelier-tote-bag",
      sku: "RK-LG-004",
      subtitle: "Generous structured leather carryall",
      description:
        "Designed for refined travel and daily poise, this deep espresso leather tote features hand-stitched rolled handles, subtle champagne-gold hardware, and a protective base.",
      materials: "Full-grain espresso leather, suede lining.",
      careInstructions: "Store upright in dust bag when not in use.",
      priceCents: 78000,
      isFeatured: true,
      isNewArrival: false,
      isBestseller: true,
      categoryPath: "leather-goods/bags/tote-bags",
      images: [
        { url: "/images/hero-2.jpg", alt: "Espresso Atelier Tote Bag", isHover: false },
        { url: "/images/cat-leather-goods.jpg", alt: "Espresso Leather Tote editorial view", isHover: true },
      ],
      variants: [
        { sku: "RK-LG-004-ESP-OS", colorName: "Espresso Brown", colorHex: "#302018", size: "One Size", stock: 8 },
        { sku: "RK-LG-004-BLK-OS", colorName: "Obsidian Black", colorHex: "#0B0B0B", size: "One Size", stock: 6 },
      ],
    },
  ];

  let prodSeq = 1;
  let varSeq = 1;
  let imgSeq = 1;

  for (const p of rawProducts) {
    const pid = `prod_${prodSeq++}`;
    productIdBySlug.set(p.slug, pid);
    const createdAt = new Date(now.getTime() + prodSeq * 60_000);
    products.push({
      id: pid,
      name: p.name,
      slug: p.slug,
      sku: p.sku,
      subtitle: p.subtitle,
      description: p.description,
      materials: p.materials,
      careInstructions: p.careInstructions,
      priceCents: p.priceCents,
      compareAtCents: null,
      isFeatured: p.isFeatured,
      isNewArrival: p.isNewArrival,
      isBestseller: p.isBestseller,
      isActive: true,
      isSampleSeed: true,
      categoryId: catByPath.get(p.categoryPath) || categories[0].id,
      createdAt,
      updatedAt: createdAt,
    });

    p.images.forEach((img, idx) => {
      productImages.push({
        id: `img_${imgSeq++}`,
        productId: pid,
        url: img.url,
        alt: img.alt,
        sortOrder: idx,
        isHover: img.isHover,
      });
    });

    p.variants.forEach((v) => {
      productVariants.push({
        id: `var_${varSeq++}`,
        productId: pid,
        sku: v.sku,
        colorName: v.colorName,
        colorHex: v.colorHex,
        size: v.size,
        priceCents: null,
        stock: v.stock,
        lowStockThreshold: 5,
        createdAt,
        updatedAt: createdAt,
      });
    });
  }

  // Collections
  const collections: CollectionRecord[] = [
    {
      id: "col_1",
      name: "After Midnight",
      slug: "after-midnight",
      type: "SEASONAL",
      subtitle: "Autumn / Winter Editorial Collection",
      description:
        "A limited seasonal study of structured leather silhouettes, fluid evening satin, and obsidian footwear crafted for quiet distinction after dusk.",
      heroImage: "/images/hero-1.jpg",
      isFeatured: true,
      sortOrder: 1,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "col_2",
      name: "The Obsidian Capsule",
      slug: "the-obsidian-capsule",
      type: "LIMITED_EDITION",
      subtitle: "Limited Edition Architectural Pieces",
      description:
        "Numbered editions celebrating pure monochrome form — sculpted outerwear, hand-finished calfskin boots, and structured carryalls.",
      heroImage: "/images/cat-clothing.jpg",
      isFeatured: true,
      sortOrder: 2,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: "col_3",
      name: "The Atelier Essentials",
      slug: "the-atelier-essentials",
      type: "CURATED_EDIT",
      subtitle: "Curated Foundations of Craft",
      description:
        "Timeless daily companions across leather goods, brushed champagne-gold jewellery, and tactile home textiles.",
      heroImage: "/images/hero-2.jpg",
      isFeatured: true,
      sortOrder: 3,
      createdAt: now,
      updatedAt: now,
    },
  ];

  const colProductMap: [string, string[]][] = [
    [
      "col_1",
      [
        "the-2am-structured-handbag",
        "midnight-satin-silk-fabric",
        "the-corridor-ankle-boots",
        "the-elevator-silk-dress",
        "atelier-leather-jacket",
      ],
    ],
    [
      "col_2",
      [
        "atelier-leather-jacket",
        "obsidian-tailored-wool-overcoat",
        "atelier-chelsea-calfskin-boots",
        "the-2am-structured-handbag",
      ],
    ],
    [
      "col_3",
      [
        "heritage-bifold-leather-wallet",
        "espresso-atelier-tote-bag",
        "nocturne-espresso-leather-belt",
        "sculpted-gold-hoop-earrings",
        "atelier-cashmere-silk-throw",
      ],
    ],
  ];

  const collectionProducts: CollectionProductRecord[] = [];
  let cpSeq = 1;
  for (const [colId, slugs] of colProductMap) {
    slugs.forEach((slug, idx) => {
      const pid = productIdBySlug.get(slug);
      if (pid) {
        collectionProducts.push({
          id: `cp_${cpSeq++}`,
          collectionId: colId,
          productId: pid,
          sortOrder: idx,
        });
      }
    });
  }

  // Shipping Methods
  const shippingMethods: ShippingMethodRecord[] = [
    {
      id: "ship_1",
      name: "Complimentary Atelier Standard",
      description: "Signature boxed delivery, complimentary on orders over $250 (configurable).",
      rateCents: 1800,
      freeOverCents: 25000,
      estimatedDays: "4–6 business days",
      regions: "Domestic & International",
      isActive: true,
    },
    {
      id: "ship_2",
      name: "Express Insured Courier",
      description: "Priority air dispatch with full transit insurance and signature confirmation.",
      rateCents: 3500,
      freeOverCents: null,
      estimatedDays: "2–3 business days",
      regions: "Domestic & International",
      isActive: true,
    },
    {
      id: "ship_3",
      name: "White-Glove Priority",
      description: "Dedicated concierge handling with scheduled delivery window.",
      rateCents: 6500,
      freeOverCents: null,
      estimatedDays: "1–2 business days",
      regions: "Select Metropolitan Areas",
      isActive: true,
    },
  ];

  // Coupons
  const coupons: CouponRecord[] = [
    {
      id: "coup_1",
      code: "ATELIER10",
      description: "10% courtesy privilege on qualifying orders",
      discountType: "PERCENT",
      discountValue: 10,
      minOrderCents: 15000,
      maxUses: null,
      usedCount: 0,
      isActive: true,
      expiresAt: null,
      createdAt: now,
    },
    {
      id: "coup_2",
      code: "WELCOME50",
      description: "$50 welcome privilege on orders over $300",
      discountType: "FIXED",
      discountValue: 5000,
      minOrderCents: 30000,
      maxUses: null,
      usedCount: 0,
      isActive: true,
      expiresAt: null,
      createdAt: now,
    },
  ];

  // CMS Pages
  const cmsPages: CmsPageRecord[] = [
    {
      id: "cms_1",
      slug: "privacy-policy",
      title: "Privacy Policy",
      category: "LEGAL",
      excerpt: null,
      isDraft: true,
      content:
        "DRAFT POLICY — PENDING CLIENT LEGAL APPROVAL.\n\nR & K ATELIER respects your privacy and is committed to protecting personal data collected through this website. Before production launch, please replace this draft with your legal counsel's approved Privacy Policy.",
      updatedAt: now,
    },
    {
      id: "cms_2",
      slug: "terms-and-conditions",
      title: "Terms & Conditions",
      category: "LEGAL",
      excerpt: null,
      isDraft: true,
      content:
        "DRAFT POLICY — PENDING CLIENT LEGAL APPROVAL.\n\nThese Terms & Conditions govern access to and purchases from R & K ATELIER. Final terms covering pricing, currency, intellectual property, governing law, and limitation of liability must be confirmed before launch.",
      updatedAt: now,
    },
    {
      id: "cms_3",
      slug: "shipping-policy",
      title: "Shipping Information",
      category: "LEGAL",
      excerpt: null,
      isDraft: true,
      content:
        "DRAFT POLICY — PENDING CLIENT CONFIRMATION.\n\nOrders are prepared in signature R & K ATELIER packaging. Final dispatch lead times, regional shipping zones, duties/taxes terms, and carrier commitments are configurable in the Admin Panel.",
      updatedAt: now,
    },
    {
      id: "cms_4",
      slug: "returns-policy",
      title: "Returns & Exchanges",
      category: "LEGAL",
      excerpt: null,
      isDraft: true,
      content:
        "DRAFT POLICY — PENDING CLIENT CONFIRMATION.\n\nEligible unworn items in original packaging with all tags attached may be submitted for return or exchange through your My Account dashboard.",
      updatedAt: now,
    },
    {
      id: "cms_5",
      slug: "refund-policy",
      title: "Refund Policy",
      category: "LEGAL",
      excerpt: null,
      isDraft: true,
      content:
        "DRAFT POLICY — PENDING CLIENT CONFIRMATION.\n\nApproved returns are inspected upon receipt at the atelier. Refunds are issued to the original payment method according to final timelines confirmed by R & K ATELIER.",
      updatedAt: now,
    },
    {
      id: "cms_6",
      slug: "cookie-policy",
      title: "Cookie Policy",
      category: "LEGAL",
      excerpt: null,
      isDraft: true,
      content:
        "DRAFT POLICY — PENDING CLIENT CONFIRMATION.\n\nThis website uses strictly necessary session cookies for authentication, shopping bag persistence, and security, alongside optional preference cookies.",
      updatedAt: now,
    },
    {
      id: "cms_7",
      slug: "the-art-of-full-grain-leather",
      title: "The Art of Full-Grain Leather",
      category: "JOURNAL",
      excerpt: "An inside look at grain selection, edge burnishing, and the patience behind enduring leatherwork.",
      isDraft: false,
      content:
        "True leather craftsmanship begins long before the first cut. At R & K ATELIER, every hide is evaluated for natural grain character, suppleness, and structural integrity. Rather than masking natural texture beneath heavy synthetic coatings, our design direction celebrates depth, hand-finished edges, and hardware proportioned to age gracefully alongside the wearer.",
      updatedAt: now,
    },
    {
      id: "cms_8",
      slug: "after-midnight-lookbook-notes",
      title: "After Midnight: Architectural Silhouettes",
      category: "JOURNAL",
      excerpt: "Exploring chiaroscuro lighting, obsidian tailoring, and fluid satin drape for the evening wardrobe.",
      isDraft: false,
      content:
        "Inspired by quiet nocturnal architecture, the After Midnight collection balances sharp tailoring with liquid movement. Deep obsidian blacks meet warm espresso leather and brushed champagne-gold accents, creating a restrained palette that rewards closer inspection.",
      updatedAt: now,
    },
  ];

  // Sample Order
  const handbagId = productIdBySlug.get("the-2am-structured-handbag") || products[0].id;
  const handbagVariant = productVariants.find((v) => v.productId === handbagId) || productVariants[0];

  const orders: OrderRecord[] = [
    {
      id: "ord_sample_1",
      orderNumber: "RK-2026-1001",
      userId: customerUser.id,
      guestEmail: null,
      status: "PROCESSING",
      paymentStatus: "PAID",
      paymentProvider: "sandbox",
      paymentIntentId: "sbx_pi_sample_1001",
      subtotalCents: 56000,
      discountCents: 0,
      shippingCents: 0,
      totalCents: 56000,
      couponCode: null,
      shippingMethodName: "Complimentary Atelier Standard",
      trackingNumber: "RK-TRK-884120",
      shippingName: "Eleanor Vance",
      shippingPhone: "+1 (000) 000-0102",
      shippingLine1: "420 Mercer Avenue",
      shippingLine2: "Suite 8B",
      shippingCity: "New York",
      shippingState: "NY",
      shippingPostal: "10013",
      shippingCountry: "United States",
      notes: null,
      createdAt: now,
      updatedAt: now,
    },
  ];

  const orderItems: OrderItemRecord[] = [
    {
      id: "oi_sample_1",
      orderId: "ord_sample_1",
      productId: handbagId,
      variantId: handbagVariant.id,
      productName: "The 2AM Structured Handbag",
      variantLabel: `${handbagVariant.colorName} / ${handbagVariant.size}`,
      sku: handbagVariant.sku,
      unitPriceCents: 56000,
      quantity: 1,
      imageUrl: "/images/prod-handbag.jpg",
    },
  ];

  const payments: PaymentRecord[] = [
    {
      id: "pay_sample_1",
      orderId: "ord_sample_1",
      provider: "sandbox",
      providerRef: "sbx_pi_sample_1001",
      amountCents: 56000,
      currency: "USD",
      status: "SUCCEEDED",
      rawPayload: null,
      createdAt: now,
    },
  ];

  const auditLogs: AuditLogRecord[] = [
    {
      id: "audit_1",
      actorId: adminUser.id,
      actorEmail: adminUser.email,
      action: "SYSTEM_INIT",
      entityType: "Store",
      entityId: null,
      details: "Initialized R & K ATELIER standalone storefront with 5 departments, 12 curated pieces, and 3 collections.",
      createdAt: now,
    },
  ];

  return {
    users: [adminUser, customerUser],
    addresses,
    categories,
    products,
    productVariants,
    productImages,
    collections,
    collectionProducts,
    orders,
    orderItems,
    payments,
    refunds: [],
    coupons,
    shippingMethods,
    returnRequests: [],
    reviews: [],
    cmsPages,
    newsletterSubscribers: [],
    contactMessages: [],
    auditLogs,
  };
}
