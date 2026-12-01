# R & K ATELIER — Luxury Fashion E-Commerce Platform

Full-stack luxury fashion e-commerce platform built with **Next.js (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, **Lenis**, **Zustand**, **Zod**, and **Prisma ORM**.

---

## Local Development Setup

```bash
npm install
npx prisma generate
npx prisma db push
npm run db:seed
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Development Demo Accounts
- **Admin Panel (`/admin`)**: `admin@rkatelier.com` / `Admin@RK2026!`
- **Customer Account (`/account`)**: `client@rkatelier.com` / `Client@RK2026!`
- **Sample Privilege Codes**: `ATELIER10` (10% off orders over $150), `WELCOME50` ($50 off orders over $300)
- **Sample Order for Tracking (`/track-order`)**: `RK-2026-1001` / `client@rkatelier.com`

---

## Production & Vercel Deployment

1. Provision a PostgreSQL database (e.g. Neon, Supabase, or Vercel Postgres).
2. In `prisma/schema.prisma`, update `datasource db { provider = "postgresql" }`.
3. Configure environment variables from `.env.example` (`DATABASE_URL`, `AUTH_SECRET`, `NEXT_PUBLIC_SITE_URL`, Stripe or Razorpay credentials, and verified business contact details).
4. Run `npx prisma migrate deploy` and seed initial categories (`npm run db:seed`).
5. Deploy to Vercel or any Node.js Next.js hosting provider.

---

## Requirements Traceability Checklist

- **5 Main Product Departments & Complete Subcategory Hierarchy**: Clothing (Men/Women/Unisex), Footwear (Men/Women/Unisex), Leather Goods (Bags/Small Leather Goods/Travel/Belts), Textiles (Fabrics/Home Textiles/Other Textiles), Accessories (Jewellery/Fashion Accessories/Hair Accessories) — seeded in DB, mega menu, mobile drawer, and dynamic `/category/[...slug]` routes.
- **Homepage Editorial Experience**: Announcement bar, transparent-to-light luxury header, cinematic hero slider, 5-department lookbook grid, warm-ivory New Arrivals, white-studio Featured Creations, dark editorial Collections (`After Midnight`, `The Obsidian Capsule`, `The Atelier Essentials`), Bestsellers, Craftsmanship section, marquee, Newsletter, and 4-column Footer.
- **Catalogue, PDP & Search**: `/shop`, `/shop/new-arrivals`, `/shop/bestsellers`, `/category/[...slug]`, `/collections`, `/collections/[slug]`, `/product/[slug]`, `/search`, live search overlay, URL-synced filters & sorting, image zoom, variant selection, server stock validation, and moderated reviews.
- **Shopping & Checkout**: Persistent Cart Drawer, `/cart`, `/wishlist`, server-validated Coupons, guest & authenticated `/checkout`, configurable Stripe/Razorpay/Sandbox payment adapter with explicit Approved/Declined/Cancelled test modes, `/order-confirmation/[id]`, and `/track-order`.
- **Customer Account**: `/login`, `/register`, `/forgot-password`, `/account`, `/account/profile`, `/account/orders`, `/account/orders/[id]` (with downloadable HTML invoice & return/cancellation request), `/account/wishlist`, `/account/addresses`, `/account/returns`.
- **12-Module Role-Protected Admin Panel**: `/admin`, `/admin/products`, `/admin/categories`, `/admin/inventory`, `/admin/orders`, `/admin/customers`, `/admin/payments`, `/admin/shipping`, `/admin/promotions`, `/admin/cms`, `/admin/reviews`, `/admin/analytics` with server-side RBAC and audit logging.
- **Brand, Support & Legal Pages**: `/about`, `/craftsmanship`, `/materials`, `/journal`, `/journal/[slug]`, `/contact`, `/help`, `/faq`, `/size-guide`, `/product-care`, `/shipping`, `/returns`, `/privacy-policy`, `/terms-and-conditions`, `/refund-policy`, `/cookie-policy`, `/sitemap.xml`, `/robots.txt`.

---

## Pending Client Inputs Before Production Launch

- Master vector SVG for the original `RK` monogram logo.
- Final verified product photography, pricing, currency, SKU inventory, and material/origin specifications.
- Production Stripe or Razorpay API keys and webhook secrets.
- Transactional email provider credentials (for order emails and password reset delivery).
- Legal counsel sign-off on draft policies (editable via Admin Panel → Website CMS).
- Verified company contact email, phone number, and social media URLs.

---

## Project Handover Disclaimer

> Disclaimer: Up to three revisions (changes) can be made after the website goes live. Any additional changes beyond this limit will be charged separately.
