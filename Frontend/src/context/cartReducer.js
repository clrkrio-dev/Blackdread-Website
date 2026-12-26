import { getProduct } from '../data/products';

export const MAX_QTY = 9;

// A cart line is one product in one size, so the key joins both.
export const itemKey = (id, size) => `${id}|${size}`;

/** Turns whatever was saved in localStorage into a clean list of cart lines. */
export function hydrateCart(saved) {
  if (!Array.isArray(saved)) return [];
  return saved
    .filter(
      (i) =>
        i &&
        getProduct(i.id) &&
        typeof i.size === 'string' &&
        Number.isInteger(i.qty) &&
        i.qty > 0 &&
        i.qty <= MAX_QTY,
    )
    .map((i) => ({ key: itemKey(i.id, i.size), id: i.id, size: i.size, qty: i.qty }));
}

export function cartReducer(items, action) {
  switch (action.type) {
    case 'add': {
      const key = itemKey(action.id, action.size);
      if (items.some((i) => i.key === key)) {
        return items.map((i) => (i.key === key ? { ...i, qty: Math.min(MAX_QTY, i.qty + 1) } : i));
      }
      return [...items, { key, id: action.id, size: action.size, qty: 1 }];
    }
    case 'increment':
      return items.map((i) => (i.key === action.key ? { ...i, qty: Math.min(MAX_QTY, i.qty + 1) } : i));
    case 'decrement':
      return items
        .map((i) => (i.key === action.key ? { ...i, qty: i.qty - 1 } : i))
        .filter((i) => i.qty > 0);
    case 'remove':
      return items.filter((i) => i.key !== action.key);
    case 'clear':
      return [];
    default:
      return items;
  }
}
