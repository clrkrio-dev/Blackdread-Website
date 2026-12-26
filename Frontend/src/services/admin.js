import { api } from '../utils/api';

// Admin/owner data loaders. Admin endpoints require an ADMIN session;
// owner endpoints require an OWNER session (same response shapes).

export async function fetchProductsAdmin({ search, category, page, limit = 1000 } = {}) {
  const { data } = await api.get('/api/products', {
    params: {
      activeOnly: false,
      limit,
      page: page || undefined,
      search: search || undefined,
      category: category && category !== 'All' ? category : undefined,
    },
  });
  return Array.isArray(data?.products) ? data.products : [];
}

export async function fetchAnalytics() {
  const { data } = await api.get('/api/admin/analytics');
  return data?.data || null;
}

export async function fetchCustomers(search) {
  const { data } = await api.get('/api/admin/customers', {
    params: { limit: 100, search: search || undefined },
  });
  return Array.isArray(data?.customers) ? data.customers : [];
}

export async function fetchOrders() {
  const { data } = await api.get('/api/admin/orders', { params: { limit: 100 } });
  return Array.isArray(data?.orders) ? data.orders : [];
}

export async function fetchPayments() {
  const { data } = await api.get('/api/admin/payments', { params: { limit: 100 } });
  return Array.isArray(data?.payments) ? data.payments : [];
}

// --- Owner endpoints (OWNER only, same shapes as admin) ---
export async function fetchOwnerAnalytics() {
  const { data } = await api.get('/api/owner/analytics');
  return data?.data || null;
}

export async function fetchOwnerOrders() {
  const { data } = await api.get('/api/owner/orders', { params: { limit: 100 } });
  return Array.isArray(data?.orders) ? data.orders : [];
}

export async function fetchOwnerPayments() {
  const { data } = await api.get('/api/owner/payments', { params: { limit: 100 } });
  return Array.isArray(data?.payments) ? data.payments : [];
}

export async function fetchOwnerCustomers() {
  const { data } = await api.get('/api/owner/customers', { params: { limit: 100 } });
  return Array.isArray(data?.customers) ? data.customers : [];
}

// --- Store settings (`base` is 'admin' or 'owner') ---
export async function fetchSettings(base) {
  const { data } = await api.get(`/api/${base}/settings`);
  return data?.data || null;
}

export async function updateSetting(base, key, value) {
  const { data } = await api.put(`/api/${base}/settings/${key}`, { value });
  return data?.data || null;
}
