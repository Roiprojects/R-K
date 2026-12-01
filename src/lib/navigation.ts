export interface NavGroup {
  name: string;
  slug: string;
  items: { name: string; href: string }[];
}

export interface DepartmentNav {
  name: string;
  slug: string;
  href: string;
  editorialImage: string;
  editorialCaption: string;
  groups: NavGroup[];
}

export const MEGA_MENU_DEPARTMENTS: DepartmentNav[] = [
  {
    name: "CLOTHING",
    slug: "clothing",
    href: "/category/clothing",
    editorialImage: "/images/cat-clothing.jpg",
    editorialCaption: "Architectural silhouettes in leather, wool & silk.",
    groups: [
      {
        name: "Men",
        slug: "men",
        items: [
          { name: "T-Shirts", href: "/category/clothing/men/t-shirts" },
          { name: "Shirts", href: "/category/clothing/men/shirts" },
          { name: "Leather Jackets", href: "/category/clothing/men/leather-jackets" },
          { name: "Trousers", href: "/category/clothing/men/trousers" },
          { name: "Jeans", href: "/category/clothing/men/jeans" },
          { name: "Coats", href: "/category/clothing/men/coats" },
        ],
      },
      {
        name: "Women",
        slug: "women",
        items: [
          { name: "Tops", href: "/category/clothing/women/tops" },
          { name: "Dresses", href: "/category/clothing/women/dresses" },
          { name: "Leather Jackets", href: "/category/clothing/women/leather-jackets" },
          { name: "Skirts", href: "/category/clothing/women/skirts" },
          { name: "Trousers", href: "/category/clothing/women/trousers" },
          { name: "Knitwear", href: "/category/clothing/women/knitwear" },
        ],
      },
      {
        name: "Unisex",
        slug: "unisex",
        items: [
          { name: "T-Shirts", href: "/category/clothing/unisex/t-shirts" },
          { name: "Hoodies", href: "/category/clothing/unisex/hoodies" },
          { name: "Jackets", href: "/category/clothing/unisex/jackets" },
        ],
      },
    ],
  },
  {
    name: "FOOTWEAR",
    slug: "footwear",
    href: "/category/footwear",
    editorialImage: "/images/cat-footwear.jpg",
    editorialCaption: "Sculpted calfskin boots, loafers & refined soles.",
    groups: [
      {
        name: "Men",
        slug: "men",
        items: [
          { name: "Formal Shoes", href: "/category/footwear/men/formal-shoes" },
          { name: "Loafers", href: "/category/footwear/men/loafers" },
          { name: "Boots", href: "/category/footwear/men/boots" },
          { name: "Sneakers", href: "/category/footwear/men/sneakers" },
          { name: "Sandals", href: "/category/footwear/men/sandals" },
        ],
      },
      {
        name: "Women",
        slug: "women",
        items: [
          { name: "Heels", href: "/category/footwear/women/heels" },
          { name: "Flats", href: "/category/footwear/women/flats" },
          { name: "Boots", href: "/category/footwear/women/boots" },
          { name: "Sneakers", href: "/category/footwear/women/sneakers" },
          { name: "Sandals", href: "/category/footwear/women/sandals" },
        ],
      },
      {
        name: "Unisex",
        slug: "unisex",
        items: [
          { name: "Casual Shoes", href: "/category/footwear/unisex/casual-shoes" },
          { name: "Sneakers", href: "/category/footwear/unisex/sneakers" },
        ],
      },
    ],
  },
  {
    name: "LEATHER GOODS",
    slug: "leather-goods",
    href: "/category/leather-goods",
    editorialImage: "/images/cat-leather-goods.jpg",
    editorialCaption: "Signature structured handbags & hand-stitched essentials.",
    groups: [
      {
        name: "Bags",
        slug: "bags",
        items: [
          { name: "Handbags", href: "/category/leather-goods/bags/handbags" },
          { name: "Shoulder Bags", href: "/category/leather-goods/bags/shoulder-bags" },
          { name: "Tote Bags", href: "/category/leather-goods/bags/tote-bags" },
          { name: "Crossbody Bags", href: "/category/leather-goods/bags/crossbody-bags" },
          { name: "Backpacks", href: "/category/leather-goods/bags/backpacks" },
        ],
      },
      {
        name: "Small Leather Goods",
        slug: "small-leather-goods",
        items: [
          { name: "Wallets", href: "/category/leather-goods/small-leather-goods/wallets" },
          { name: "Cardholders", href: "/category/leather-goods/small-leather-goods/cardholders" },
          { name: "Purses", href: "/category/leather-goods/small-leather-goods/purses" },
          { name: "Keyholders", href: "/category/leather-goods/small-leather-goods/keyholders" },
        ],
      },
      {
        name: "Travel",
        slug: "travel",
        items: [
          { name: "Travel Bags", href: "/category/leather-goods/travel/travel-bags" },
          { name: "Luggage", href: "/category/leather-goods/travel/luggage" },
          { name: "Duffel Bags", href: "/category/leather-goods/travel/duffel-bags" },
        ],
      },
      {
        name: "Belts",
        slug: "belts",
        items: [
          { name: "Leather Belts", href: "/category/leather-goods/belts/leather-belts" },
          { name: "Fashion Belts", href: "/category/leather-goods/belts/fashion-belts" },
        ],
      },
    ],
  },
  {
    name: "TEXTILES",
    slug: "textiles",
    href: "/category/textiles",
    editorialImage: "/images/cat-textiles.jpg",
    editorialCaption: "Lustrous silks, woven linens & serene home textiles.",
    groups: [
      {
        name: "Fabrics",
        slug: "fabrics",
        items: [
          { name: "Cotton", href: "/category/textiles/fabrics/cotton" },
          { name: "Silk", href: "/category/textiles/fabrics/silk" },
          { name: "Linen", href: "/category/textiles/fabrics/linen" },
          { name: "Blended Fabrics", href: "/category/textiles/fabrics/blended-fabrics" },
        ],
      },
      {
        name: "Home Textiles",
        slug: "home-textiles",
        items: [
          { name: "Bedsheets", href: "/category/textiles/home-textiles/bedsheets" },
          { name: "Cushion Covers", href: "/category/textiles/home-textiles/cushion-covers" },
          { name: "Throws", href: "/category/textiles/home-textiles/throws" },
          { name: "Blankets", href: "/category/textiles/home-textiles/blankets" },
        ],
      },
      {
        name: "Other Textiles",
        slug: "other-textiles",
        items: [
          { name: "Towels", href: "/category/textiles/other-textiles/towels" },
          { name: "Table Linen", href: "/category/textiles/other-textiles/table-linen" },
          { name: "Fabric Accessories", href: "/category/textiles/other-textiles/fabric-accessories" },
        ],
      },
    ],
  },
  {
    name: "ACCESSORIES",
    slug: "accessories",
    href: "/category/accessories",
    editorialImage: "/images/cat-accessories.jpg",
    editorialCaption: "Brushed champagne-gold jewellery & timeless finishing touches.",
    groups: [
      {
        name: "Jewellery",
        slug: "jewellery",
        items: [
          { name: "Earrings", href: "/category/accessories/jewellery/earrings" },
          { name: "Necklaces", href: "/category/accessories/jewellery/necklaces" },
          { name: "Bracelets", href: "/category/accessories/jewellery/bracelets" },
          { name: "Rings", href: "/category/accessories/jewellery/rings" },
        ],
      },
      {
        name: "Fashion Accessories",
        slug: "fashion-accessories",
        items: [
          { name: "Scarves", href: "/category/accessories/fashion-accessories/scarves" },
          { name: "Sunglasses", href: "/category/accessories/fashion-accessories/sunglasses" },
          { name: "Hats", href: "/category/accessories/fashion-accessories/hats" },
          { name: "Watches", href: "/category/accessories/fashion-accessories/watches" },
        ],
      },
      {
        name: "Hair Accessories",
        slug: "hair-accessories",
        items: [
          { name: "Hair Clips", href: "/category/accessories/hair-accessories/hair-clips" },
          { name: "Hair Bands", href: "/category/accessories/hair-accessories/hair-bands" },
          {
            name: "Decorative Hair Accessories",
            href: "/category/accessories/hair-accessories/decorative-hair-accessories",
          },
        ],
      },
    ],
  },
];

export const FOOTER_COLUMNS = {
  shop: [
    { label: "All Products", href: "/shop" },
    { label: "New Arrivals", href: "/shop/new-arrivals" },
    { label: "Clothing", href: "/category/clothing" },
    { label: "Footwear", href: "/category/footwear" },
    { label: "Leather Goods", href: "/category/leather-goods" },
    { label: "Textiles", href: "/category/textiles" },
    { label: "Accessories", href: "/category/accessories" },
    { label: "Collections", href: "/collections" },
  ],
  customerCare: [
    { label: "Contact Us", href: "/contact" },
    { label: "FAQs", href: "/faq" },
    { label: "Size Guide", href: "/size-guide" },
    { label: "Track Order", href: "/track-order" },
    { label: "Shipping Information", href: "/shipping" },
    { label: "Returns & Exchanges", href: "/returns" },
    { label: "Product Care", href: "/product-care" },
  ],
  about: [
    { label: "Our Story", href: "/about" },
    { label: "Craftsmanship", href: "/craftsmanship" },
    { label: "Materials", href: "/materials" },
    { label: "Editorial / Journal", href: "/journal" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms-and-conditions" },
    { label: "Refund Policy", href: "/refund-policy" },
    { label: "Cookie Policy", href: "/cookie-policy" },
  ],
};
