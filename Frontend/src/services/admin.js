import { api } from '../utils/api';

// Admin data loaders (all require an ADMIN session on the backend).

export async function fetchProductsAdmin({ search, category } = {}) {
  const { data } = await api.get('/api/products', {
    params: {
      activeOnly: false,
      limit: 100,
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
