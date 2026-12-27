import { useState } from 'react';
import AdminLayout from '../../components/AdminLayout/AdminLayout';
import { AdminFeedback, AdminGrid, PanelLink, StatusBadge, TableToggle } from '../../components/AdminLayout/AdminData';
import { useAdminFetch } from '../../hooks/useAdminFetch';
import { fetchAnalytics } from '../../services/admin';
import { peso, formatDate, stockTone } from '../../utils/format';

export default function AdminDashboard() {
  const { data: a, loading, error } = useAdminFetch(() => fetchAnalytics(), []);
  const customers = a?.usersByRole?.find((u) => u.role === 'CUSTOMER')?.count ?? null;
  const value = (n) => (n === null || n === undefined ? 'â€”' : n);

  const [showAllProducts, setShowAllProducts] = useState(false);
  const [showAllLowStock, setShowAllLowStock] = useState(false);
  const [showAllMovements, setShowAllMovements] = useState(false);
  const recentProducts = a?.recentProducts || [];
  const lowStock = a?.lowStockVariants || [];
  const movements = a?.recentMovements || [];

  return (
    <AdminLayout title="Dashboard" subtitle="Overview of store activity, orders, and catalog status.">
      <AdminFeedback loading={loading} error={error} empty={!loading && !error && !a} emptyText="No analytics data yet." />

      <div className="admin-stats">
        <div className="admin-stat"><p className="mono admin-stat-label">PRODUCTS</p><p className="admin-stat-value">{value(a?.products?.total)}</p></div>
        <div className="admin-stat"><p className="mono admin-stat-label">ORDERS</p><p className="admin-stat-value">{value(a?.orders?.total)}</p></div>
        <div className="admin-stat"><p className="mono admin-stat-label">CUSTOMERS</p><p className="admin-stat-value">{value(customers)}</p></div>
        <div className="admin-stat"><p className="mono admin-stat-label">REVENUE</p><p className="admin-stat-value">{a ? peso(a.orders?.revenue) : 'â€”'}</p></div>
      </div>

      <AdminGrid>
        <div className="admin-panel">
          <h2 className="admin-panel-title">Recent products</h2>
          {a?.recentProducts?.length ? (
            <ul className="admin-list">
              {(showAllProducts ? recentProducts : recentProducts.slice(0, 5)).map((p) => (
                <li key={p.id}>
                  <span className="admin-list-main">
                    {p.name}
                    <span className="mono admin-list-sub">{p.slug} Â· {p.category} Â· {p._count?.variants ?? 0} variants</span>
                  </span>
                  <span>{peso(p.price)}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="admin-panel-text">No products yet.</p>
          )}
          <TableToggle expanded={showAllProducts} onToggle={() => setShowAllProducts((v) => !v)} total={recentProducts.length} />
          <PanelLink to="/admin/products">Manage products →</PanelLink>
        </div>

        <div className="admin-panel">
          <h2 className="admin-panel-title">Low stock</h2>
          {a?.lowStockVariants?.length ? (
            <ul className="admin-list">
              {(showAllLowStock ? lowStock : lowStock.slice(0, 5)).map((v) => (
                <li key={v.id}>
                  <span className="admin-list-main">
                    {v.product?.name}
                    <span className="mono admin-list-sub">{v.sku} Â· {v.size} Â· {v.color}</span>
                  </span>
                  <StatusBadge tone={stockTone(v.stock)}>{v.stock} left</StatusBadge>
                </li>
              ))}
            </ul>
          ) : (
            <p className="admin-panel-text">No low-stock variants.</p>
          )}
          <TableToggle expanded={showAllLowStock} onToggle={() => setShowAllLowStock((v) => !v)} total={lowStock.length} />
          <PanelLink to="/admin/inventory">Manage inventory →</PanelLink>
        </div>
      </AdminGrid>

      <div className="admin-panel">
        <h2 className="admin-panel-title">Recent stock movements</h2>
        {a?.recentMovements?.length ? (
          <div className="admin-table-wrap" style={{ border: 0, marginBottom: 0 }}>
            <table className="admin-table">
              <thead><tr><th>Variant</th><th>Type</th><th>Change</th><th>Stock</th><th>Date</th></tr></thead>
              <tbody>
                {(showAllMovements ? movements : movements.slice(0, 5)).map((m) => (
                  <tr key={m.id}>
                    <td>{m.variant?.sku}<span className="mono admin-cell-sub">{m.variant?.product?.name}</span></td>
                    <td>{m.type}</td>
                    <td>{m.quantityChange > 0 ? `+${m.quantityChange}` : m.quantityChange}</td>
                    <td>{m.stockBefore} â†’ {m.stockAfter}</td>
                    <td>{formatDate(m.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="admin-panel-text">No stock movements yet.</p>
        )}
        <TableToggle expanded={showAllMovements} onToggle={() => setShowAllMovements((v) => !v)} total={movements.length} />
      </div>
    </AdminLayout>
  );
}
