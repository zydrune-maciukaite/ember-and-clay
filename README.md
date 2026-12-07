# Ember & Clay

Astro website for a small shop selling handmade home accessories: bowls, trinket trays, vases and lamps.

## Pages

- `/` — landing page: hero, collections, our story, how it's made, reviews, newsletter
- `/store` — store page. Shows a "coming soon" state until products are added.

## Run locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to ./dist
```

## Adding products

Products live in `src/data/products.ts`. The list is empty for now; products will be
added through the Hostinger connector. Each product needs `id`, `name`, `price`,
`currency` and a `category` that matches a slug in `src/data/categories.ts`
(`bowls`, `trinket-trays`, `vases`, `lamps`).
