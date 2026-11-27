# Bites Demo

React, Tailwind CSS and Vite food-ordering demo for Fortrano Technology. Photos, the Bites wordmark and the Manrope font are bundled in public/.

## Run in VS Code

Use Node.js 22 LTS or later. Open this folder in VS Code, open Terminal → New Terminal, then run:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Append `?table=08` to prefill table 08 at dine-in checkout.

## Edit the project

- src/menu.js — products, descriptions, prices in naira, categories, sides and photo mapping
- src/Layout.jsx — header, hero, community section, footer and photography credits
- src/main.jsx — search, category filters, product grid and persistent bag
- src/Order.jsx — customisation, checkout and simulated order confirmation
- src/style.css and tailwind.config.js — typography, responsive layouts and Tailwind design tokens
- public/images and public/fonts — local assets

## Production preview

Run `npm run build`, then `npm run preview`. The static production site is generated in dist/. Checkout runs in the browser. A completed demo order clears the local shopping bag and simulates preparation and readiness.
