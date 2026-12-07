/**
 * Products shown on /store.
 *
 * This list is intentionally empty. Products will be managed in the
 * Hostinger store and pulled in via the Hostinger connector. Until then,
 * the store page shows a "coming soon" state.
 */
export interface Product {
  id: string;
  name: string;
  price: number;
  currency: string;
  category: string; // matches a slug in categories.ts
  image?: string;
  url?: string; // link to the product / checkout page
}

export const products: Product[] = [];
