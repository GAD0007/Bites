# Bites Demo

A React, Tailwind CSS and Vite food-ordering demo for Fortrano Technology. The interface uses locally bundled food photos, the Bites wordmark and the Manrope font.

## Run locally

Use Node.js 22 LTS or later. From the project folder, run:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Append `?table=08` to prefill table 08 at dine-in checkout.

## Project files

- `src/App.jsx` — page state and routing, search, category filters, product grid and persistent bag
- `src/Layout.jsx` — header, hero, community section and site footer
- `src/Order.jsx` — product details, account and mobile-menu drawers, bag, checkout and order confirmation
- `src/menu.js` — products, descriptions, prices in naira, categories, sides and photo mapping
- `src/style.css` and `tailwind.config.js` — typography, responsive layouts and design tokens
- `public/images` and `public/fonts` — local assets

## Demo behavior

Account and checkout flows are UI demos; no authentication provider or live payment integration is connected. Checkout simulates an order and clears the local bag. The app writes bag and delivery-location state using the current Bites storage keys and can read saved values from the previous PANU keys.

## Production preview

Run `npm run build` to generate the static site in `dist/`. Run `npm run preview` to serve the production build locally.
