import { api } from '../utils/api';
import { PRODUCTS as STATIC_PRODUCTS } from '../data/products';

const bySlug = new Map(STATIC_PRODUCTS.map((p) => [p.id, p]));

export function mergeProduct(apiProduct) {
  const local = bySlug.get(apiProduct.slug) || bySlug.get(apiProduct.id);
  const apiImage = (Array.isArray(apiProduct.images) && apiProduct.images[0]?.imageUrl) || apiProduct.imageUrl || '';
  if (local) {
    return {
      ...local,
      id: local.id,
      name: apiProduct.name ?? local.name,
      cat: apiProduct.category ?? local.cat,
      price: Number(apiProduct.price ?? local.price),
      note: apiProduct.description ?? local.note,
      image: apiImage || local.image || '',
      inStock: Array.isArray(apiProduct.variants)
        ? apiProduct.variants.some((v) => (v.stock ?? 0) > 0)
        : true,
    };
  }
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
    image: apiImage,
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
    return STATIC_PRODUCTS;
  }
}
