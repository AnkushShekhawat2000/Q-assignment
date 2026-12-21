# Quickeee

Quickeee is a polished, frontend-only shopping experience for discovering products, building a wishlist, applying offers, and completing a mock checkout.

Built with React, Vite, Redux Toolkit, React Router, and localStorage persistence.

## Preview

Run the app locally and open the URL shown by Vite:

```bash
npm install
npm run dev
```

Requirements:

- Node.js 18 or newer
- npm

## Features

- Responsive storefront with search, category filtering, sorting, and price filtering
- Product variants and a persistent wishlist
- Variant-aware shopping bag with quantity controls and item removal
- Percentage and fixed coupons
- Automatic delivery fee calculation
- Free delivery for orders of ₹999 or more
- Mock UPI, card, net banking, and cash-on-delivery checkout
- COD availability for payable amounts below ₹5,000
- Payment simulation using UPI ID `fail@upi`
- Order confirmation with a generated order reference

## Project structure

```text
src/
├── components/       Shared header, footer, cards, and summaries
├── data/             Product and coupon demo data
├── features/cart/    Redux Toolkit cart and wishlist state
├── pages/            Storefront and shopping flow pages
├── utils/            Cart calculations and helpers
├── App.jsx           Routes and application layout
└── styles.css        Global and responsive styles
```

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build locally |

## Demo behavior

Quickeee uses mock data and does not process real payments or send personal or card information to a server.

Do not enter real payment details. To test a failed UPI payment, use `fail@upi`.

## Cart persistence

Cart and wishlist state is stored in the browser through Redux Persist. Clear site storage from browser developer tools to restore the demo to its initial state.
