BITES UI UPDATE — replacement files only
1. Back up your original Bites-main folder.
2. Extract this archive. Copy src/App.jsx, src/Layout.jsx, src/Order.jsx, src/style.css and tailwind.config.js into the corresponding locations in Bites-main. menu.js is included unchanged for reference.
3. Keep your existing public folder, main.jsx, package.json, lockfile and index.html.
4. Run npm install, then npm run dev. Test at mobile and desktop widths, and run npm run build if available.
Notes: Existing product photos are retained pending verified Bites photos. Category symbols replace visibly mismatched imagery. Existing checkout and account are demos, not live payment/authentication. Legacy local storage is read when the new key is absent. No live deployment or browser test was performed. Orange was darkened for contrast. Original Drive files unchanged.
