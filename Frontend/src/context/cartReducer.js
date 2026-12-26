import { getProduct } from '../data/products';

export const MAX_QTY = 9;

// A cart line is one product in one size, so the key joins both.
export const itemKey = (id, size) => `${id}|${size}`;

function snapshotFromStatic(id) {
  try {
    const p = getProduct(id);
    return {
      name: p.name,
      price: Number(p.price || 0),
      cat: p.cat || '',
      cname: p.cname || '',
      one: !!p.one,
      image: p.image || '',
      type: p.type || 'tee',
      color: p.color,
      ink: p.ink,
      print: p.print,
      productId: p.productId || '',
    };
  } catch {
    return null;
  }
}

function snapshotFromProduct(product) {
  if (!product || typeof product !== 'object') return null;
  return {
    name: product.name || 'Product',
    price: Number(product.price || 0),
    cat: product.cat || '',
    cname: product.cname || '',
    one: !!product.one,
    image: product.image || '',
    type: product.type || 'tee',
    color: product.color,
    ink: product.ink,
    print: product.print,
    productId: product.productId || '',
  };
}

/** Turns whatever was saved in localStorage into a clean list of cart lines. */
export function hydrateCart(saved) {
  if (!Array.isArray(saved)) return [];
  const out = [];
  for (const i of saved) {
    if (!i || typeof i.id !== 'string' || typeof i.size !== 'string') continue;
    if (!Number.isInteger(i.qty) || i.qty <= 0 || i.qty > MAX_QTY) continue;
    const hasSnap = typeof i.name === 'string' && Number.isFinite(Number(i.price));
    const snap = hasSnap ? snapshotFromProduct(i) : snapshotFromStatic(i.id);
    if (!snap) continue;
    out.push({ key: itemKey(i.id, i.size), id: i.id, size: i.size, qty: i.qty, ...snap });
  }
  return out;
}

export function cartReducer(items, action) {
  switch (action.type) {
    case 'add': {
      const key = itemKey(action.id, action.size);
      if (items.some((i) => i.key === key)) {
        return items.map((i) => (i.key === key ? { ...i, qty: Math.min(MAX_QTY, i.qty + 1) } : i));
      }
      const snap = snapshotFromProduct(action.product) || snapshotFromStatic(action.id);
      if (!snap) return items;
      return [...items, { key, id: action.id, size: action.size, qty: 1, ...snap }];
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
