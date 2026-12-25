import { useEffect, useState } from 'react';
import AdminLayout from '../components/AdminLayout/AdminLayout';
import { api } from '../utils/api';

export default function AdminDashboard() {
  const [stats, setStats] = useState({ products: null, orders: null, customers: null, payments: null });

  useEffect(() => {
    let alive = true;
    api.get('/api/products', { params: { limit: 1 } })
      .then(({ data }) => {
        if (alive) setStats((s) => ({ ...s, products: data?.pagination?.total ?? null }));
      })
      .catch(() => {});
    return () => { alive = false; };
  }, []);

  const value = (n) => (n === null || n === undefined ? '—' : n);

  return (
    <AdminLayout
      title="Dashboard"
      subtitle="Overview of store activity, orders, and catalog status."
    >
      <div className="admin-stats">
        <div className="admin-stat">
          <p className="mono admin-stat-label">PRODUCTS</p>
          <p className="admin-stat-value">{value(stats.products)}</p>
        </div>
        <div className="admin-stat">
          <p className="mono admin-stat-label">ORDERS</p>
          <p className="admin-stat-value">{value(stats.orders)}</p>
        </div>
        <div className="admin-stat">
          <p className="mono admin-stat-label">CUSTOMERS</p>
          <p className="admin-stat-value">{value(stats.customers)}</p>
        </div>
        <div className="admin-stat">
          <p className="mono admin-stat-label">PAYMENTS</p>
          <p className="admin-stat-value">{value(stats.payments)}</p>
        </div>
      </div>

      <div className="admin-panel">
        <h2 className="admin-panel-title">Welcome to the admin panel</h2>
        <p className="admin-panel-text">
          Use the main menu to manage products, categories, inventory, orders, payments, and customers.
        </p>
      </div>
    </AdminLayout>
  );
}
