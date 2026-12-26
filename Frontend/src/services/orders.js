import { api } from '../utils/api';

// Signed-in customer order calls (requireAuth on the backend).

export async function fetchMyOrders() {
  const { data } = await api.get('/api/orders/mine');
  return Array.isArray(data?.orders) ? data.orders : [];
}

export async function createOrder(payload) {
  const { data } = await api.post('/api/orders', payload);
  return data?.data || null;
}

export async function createOrderPayment(orderId, payload) {
  const { data } = await api.post(`/api/orders/${orderId}/payment`, payload);
  return data?.data || null;
}
