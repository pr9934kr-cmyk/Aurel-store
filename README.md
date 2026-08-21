# AUREL — Modern Fashion Store

A production-style Next.js + Tailwind e-commerce frontend for Men, Women and Kids.

## Included
- Responsive homepage with rotating hero, categories, new arrivals, best sellers, promo, social feed and newsletter.
- Shop filters: category, size, color, price, brand, rating + sorting.
- 24 dummy products in `lib/products.ts`.
- Product detail pages with gallery, size guide, pincode checker, accordion, reviews and related products.
- localStorage cart + wishlist.
- Coupon `WELCOME50` for 50% off in cart.
- Toast notifications and low-stock messaging.
- Checkout UI for UPI, card, netbanking and COD (gateway placeholder).
- Account/login UI.
- SEO metadata, sitemap and robots.

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Production integrations
### Shopify
Best route: keep this storefront as a headless Next.js frontend and use Shopify Storefront API for products, collections, cart and checkout. Replace `lib/products.ts` with server-side Shopify queries, use Shopify's cart API, and redirect checkout to the Shopify-hosted checkout URL. Store credentials only in server environment variables.

### WooCommerce
Use the WooCommerce REST API (server-side) for products/orders and WooCommerce Store API for cart/checkout. Keep consumer keys server-only. For production, add webhooks for inventory/order synchronization.

### Stripe
Create PaymentIntents or Checkout Sessions on the server. Never put the Stripe secret key in client code. The checkout button should call a Next.js route such as `/api/create-checkout-session`, then redirect to Stripe Checkout. Add webhook verification at `/api/webhooks/stripe` to mark orders paid and update inventory.

## Replace brand
Change `AUREL` in `components/header.tsx`, `components/footer.tsx`, metadata in `app/layout.tsx`, and copy in `components/home.tsx`.

## Images
Dummy product imagery uses Unsplash URLs. For production, download/licence your own product photography or use a CDN and Next Image optimization.
