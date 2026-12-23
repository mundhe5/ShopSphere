# ShopSphere — Angular E-commerce Marketplace

A premium, responsive e-commerce portfolio project built with Angular standalone components, TypeScript, Bootstrap 5 and CSS.

## Requirements
- Node.js 20.11+ (Node 22 LTS recommended)
- npm

## Run locally
```bash
npm install
npm start
```
Open http://localhost:4200

## Production build
```bash
npm run build
```

## Included features
- Premium responsive storefront and navigation
- Product catalogue, search, category filtering and sorting
- Product detail pages
- Persistent cart and wishlist (LocalStorage)
- Demo login/register forms
- Checkout demo and order confirmation
- Order history
- Admin dashboard with local demo product CRUD
- Responsive layout and mobile navigation

## Demo notes
This project uses local sample data and browser LocalStorage. Authentication, checkout and admin functions are demonstrations only; no real backend, payment gateway or secure authentication is configured. Do not enter real payment card details.

## Suggested demo
1. Browse products and use search/category filters.
2. Add products to cart and refresh the page to verify persistence.
3. Add/remove wishlist items.
4. Use demo login with any valid email and password of at least 6 characters.
5. Complete the mock checkout.
6. Open `/admin` to try local product management.

## Structure
- `src/app/core`: models and services
- `src/app/shared`: reusable navigation, footer and product card
- `src/app/pages`: page components
- `src/app/app.routes.ts`: route configuration
