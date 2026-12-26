import { api } from '../utils/api';
import { PRODUCTS as STATIC_PRODUCTS } from '../data/products';

const bySlug = new Map(STATIC_PRODUCTS.map((p) => [p.id, p]));

// Merge backend product records with local visual/catalog fields.
// Backend is the source for name/price/category/active/variants; local data
// provides visual rendering fields (type/color/ink/print/image/flag/one).
export function mergeProduct(apiProduct) {
  const local = bySlug.get(apiProduct.slug) || bySlug.get(apiProduct.id);
  if (local) {
    return {
      ...local,
      id: local.id,
      name: apiProduct.name ?? local.name,
      cat: apiProduct.category ?? local.cat,
      price: Number(apiProduct.price ?? local.price),
      note: apiProduct.description ?? local.note,
      inStock: Array.isArray(apiProduct.variants)
        ? apiProduct.variants.some((v) => (v.stock ?? 0) > 0)
        : true,
    };
  }
  // Unknown backend product: render with safe defaults.
  return {
    id: apiProduct.slug || apiProduct.id,
    name: apiProduct.name,
    cat: apiProduct.category || 'All',
    price: Number(apiProduct.price ?? 0),
    type: 'tee',
    color: '#0f0f0f',
    cname: 'Black',
    ink: '#dcdcdc',
    print: 'chest',
    note: apiProduct.description || '',
    inStock: Array.isArray(apiProduct.variants)
      ? apiProduct.variants.some((v) => (v.stock ?? 0) > 0)
      : true,
  };
}

export async function fetchCatalog() {
  try {
    const { data } = await api.get('/api/products', { params: { activeOnly: true, limit: 1000 } });
    const list = Array.isArray(data?.products) ? data.products : [];
    if (list.length === 0) return STATIC_PRODUCTS;
    return list.map(mergeProduct);
  } catch {
    // Backend unavailable or DB not ready: keep the local catalog.
    return STATIC_PRODUCTS;
  }
}
