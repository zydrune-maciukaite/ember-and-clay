# Ember & Clay

Astro website for a small shop selling handmade home accessories: bowls, trinket trays, vases and lamps.

## Pages

- `/` — landing page: hero, collections, our story, how it's made, reviews, newsletter
- `/store` — store page with live products from Hostinger
- `/checkout/success`, `/checkout/cancel` — pages shown after checkout

## Run locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to ./dist
```

## Products (Hostinger Ecommerce)

The Store page loads products in the browser from the public Hostinger Storefront API,
so anything you add, edit or remove in Hostinger shows up on the next page load. No rebuild needed.

- Settings: `src/config.ts` (sales channel `scha_01M986EQGEW3JYAPE6E5E6M96V`)
- Manage products: https://ecommerce.hostinger.com/store/store_01M986CG5HYN7JF11C6HZJ5TNX/products
- "Buy now" sends the customer to Hostinger checkout. Afterwards they land on
  `/checkout/success/` or `/checkout/cancel/`.
- Category filters match a product's **collection** in Hostinger. Name collections
  `bowls`, `trinket-trays`, `vases` or `lamps` (or Bowls, Trinket Trays, Vases, Lamps).

Checkout needs the site to run on **https** (Hostinger rejects http return URLs), so
"Buy now" only works on the deployed site, not on `localhost`.
