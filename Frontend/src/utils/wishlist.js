import { readJSON, writeJSON } from './storage';

const KEY = 'blackdread-wishlist-v1';

export function readWishlist() {
  const list = readJSON(KEY, []);
  return Array.isArray(list) ? list.filter((x) => x && typeof x.id === 'string') : [];
}

export function writeWishlist(list) {
  writeJSON(KEY, list);
}

export function toggleWishlist(product) {
  const list = readWishlist();
  const exists = list.some((x) => x.id === product.id);
  const next = exists ? list.filter((x) => x.id !== product.id) : [...list, {
    id: product.id,
    name: product.name,
    price: Number(product.price || 0),
    cat: product.cat || '',
    cname: product.cname || '',
    image: product.image || '',
    type: product.type || 'tee',
    color: product.color,
    ink: product.ink,
    print: product.print,
    one: !!product.one,
    inStock: product.inStock !== false,
  }];
  writeWishlist(next);
  return { items: next, saved: !exists };
}
