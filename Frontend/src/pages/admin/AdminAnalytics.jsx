import { useState } from 'react';
import AdminLayout from '../../components/AdminLayout/AdminLayout';
import { AdminFeedback, AdminGrid, StatusBadge, TableToggle } from '../../components/AdminLayout/AdminData';
import { useAdminFetch } from '../../hooks/useAdminFetch';
import { fetchAnalytics } from '../../services/admin';
import { peso, formatDate, stockTone } from '../../utils/format';

function BarRows({ rows, labelKey, valueKey, formatValue }) {
  const max = Math.max(1, ...rows.map((r) => Number(r[valueKey] || 0)));
  if (!rows.length) return <p className="admin-panel-text">No data yet.</p>;
  return (
    <div>
      {rows.map((r) => (
        <div className="admin-bar-row" key={r[labelKey]}>
          <span>{r[labelKey]}</span>
          <span className="admin-bar-track"><span className="admin-bar-fill" style={{ width: `${Math.max(2, (Number(r[valueKey] || 0) / max) * 100)}%`, display: 'block' }} /></span>
          <span className="mono admin-bar-value">{formatValue ? formatValue(r) : r[valueKey]}</span>
        </div>
      ))}
    </div>
  );
}

export default function AdminAnalytics() {
  const [showAllCategories, setShowAllCategories] = useState(false);
  const [showAllLowStock, setShowAllLowStock] = useState(false);
  const [showAllMovements, setShowAllMovements] = useState(false);
  const { data: a, loading, error } = useAdminFetch(() => fetchAnalytics(), []);
  const value = (n) => (n === null || n === undefined ? 'â€”' : n);

  return (
    <AdminLayout title="Analytics" subtitle="Catalog, inventory, orders, payments, and users at a glance.">
      <AdminFeedback loading={loading} error={error} empty={!loading && !error && !a} emptyText="No analytics data yet." />

      <div className="admin-stats">
        <div className="admin-stat"><p className="mono admin-stat-label">PRODUCTS (ACTIVE)</p><p className="admin-stat-value">{a ? `${value(a.products?.active)} / ${value(a.products?.total)}` : 'â€”'}</p></div>
        <div className="admin-stat"><p className="mono admin-stat-label">STOCK UNITS</p><p className="admin-stat-value">{value(a?.variants?.totalStock)}</p></div>
        <div className="admin-stat"><p className="mono admin-stat-label">INVENTORY VALUE</p><p className="admin-stat-value">{a ? peso(a.inventoryValue) : 'â€”'}</p></div>
        <div className="admin-stat"><p className="mono admin-stat-label">REVENUE (PAID ORDERS)</p><p className="admin-stat-value">{a ? peso(a.orders?.revenue) : 'â€”'}</p></div>
      </div>
      <div className="admin-stats">
        <div className="admin-stat"><p className="mono admin-stat-label">ORDERS</p><p className="admin-stat-value">{value(a?.orders?.total)}</p></div>
        <div className="admin-stat"><p className="mono admin-stat-label">PAYMENTS SUCCEEDED</p><p className="admin-stat-value">{a ? peso(a.payments?.succeededAmount) : 'â€”'}</p></div>
        <div className="admin-stat"><p className="mono admin-stat-label">LOW-STOCK VARIANTS</p><p className="admin-stat-value">{value(a?.variants?.lowStock)}</p></div>
        <div className="admin-stat"><p className="mono admin-stat-label">FEATURED PRODUCTS</p><p className="admin-stat-value">{value(a?.products?.featured)}</p></div>
      </div>

      <AdminGrid>
        <div className="admin-panel">
          <h2 className="admin-panel-title">Stock by category</h2>
          <BarRows rows={a?.categories || []} labelKey="category" valueKey="stock" formatValue={(r) => `${r.stock} units`} />
        </div>
        <div className="admin-panel">
          <h2 className="admin-panel-title">Products by category</h2>
          <BarRows rows={a?.categories || []} labelKey="category" valueKey="products" formatValue={(r) => `${r.products} (${r.active} active)`} />
        </div>
      </AdminGrid>

      <AdminGrid>
        <div className="admin-panel">
          <h2 className="admin-panel-title">Orders by status</h2>
          {(a?.orders?.byStatus || []).length ? (
            <ul className="admin-list">
              {a.orders.byStatus.map((s) => (
                <li key={s.status}><span>{s.status}</span><StatusBadge>{s.count}</StatusBadge></li>
              ))}
            </ul>
          ) : <p className="admin-panel-text">No orders yet.</p>}
        </div>
        <div className="admin-panel">
          <h2 className="admin-panel-title">Payments by status</h2>
          {(a?.payments?.byStatus || []).length ? (
            <ul className="admin-list">
              {a.payments.byStatus.map((s) => (
                <li key={s.status}><span>{s.status}</span><StatusBadge tone={s.status === 'SUCCEEDED' ? 'good' : s.status === 'FAILED' ? 'danger' : undefined}>{s.count}</StatusBadge></li>
              ))}
            </ul>
          ) : <p className="admin-panel-text">No payments yet.</p>}
        </div>
      </AdminGrid>

      <AdminGrid>
        <div className="admin-panel">
          <h2 className="admin-panel-title">Category detail</h2>
          {a?.categories?.length ? (
            <div className="admin-table-wrap" style={{ border: 0, marginBottom: 0 }}>
              <table className="admin-table">
                <thead><tr><th>Category</th><th>Products</th><th>Active</th><th>Stock</th><th>Avg price</th><th>Value</th></tr></thead>
                <tbody>
                  {(showAllCategories ? a.categories : a.categories.slice(0, 3)).map((c) => (
                    <tr key={c.category}>
                      <td>{c.category}</td><td>{c.products}</td><td>{c.active}</td><td>{c.stock}</td>
                      <td>{peso(Math.round(c.avgPrice))}</td><td>{peso(c.inventoryValue)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : <p className="admin-panel-text">No categories yet.</p>}
          <TableToggle expanded={showAllCategories} onToggle={() => setShowAllCategories((v) => !v)} total={a?.categories?.length || 0} preview={3} />
        </div>

        <div className="admin-panel">
          <h2 className="admin-panel-title">Low stock variants</h2>
          {a?.lowStockVariants?.length ? (
            <ul className="admin-list">
              {(showAllLowStock ? a.lowStockVariants : a.lowStockVariants.slice(0, 5)).map((v) => (
                <li key={v.id}>
                  <span className="admin-list-main">{v.sku}<span className="mono admin-list-sub">{v.product?.name} Â· {v.size} Â· {v.color}</span></span>
                  <StatusBadge tone={stockTone(v.stock)}>{v.stock} left</StatusBadge>
                </li>
              ))}
            </ul>
          ) : <p className="admin-panel-text">Nothing below 5 units.</p>}
          <TableToggle expanded={showAllLowStock} onToggle={() => setShowAllLowStock((v) => !v)} total={a?.lowStockVariants?.length || 0} />
        </div>
      </AdminGrid>

      <div className="admin-panel">
        <h2 className="admin-panel-title">Recent inventory movements</h2>
        {a?.recentMovements?.length ? (
          <div className="admin-table-wrap" style={{ border: 0, marginBottom: 0 }}>
            <table className="admin-table">
              <thead><tr><th>Variant</th><th>Type</th><th>Change</th><th>Stock</th><th>Note</th><th>Date</th></tr></thead>
              <tbody>
                {(showAllMovements ? a.recentMovements : a.recentMovements.slice(0, 5)).map((m) => (
                  <tr key={m.id}>
                    <td>{m.variant?.sku}<span className="mono admin-cell-sub">{m.variant?.product?.name}</span></td>
                    <td>{m.type}</td>
                    <td>{m.quantityChange > 0 ? `+${m.quantityChange}` : m.quantityChange}</td>
                    <td>{m.stockBefore} â†’ {m.stockAfter}</td>
                    <td>{m.note || 'â€”'}</td>
                    <td>{formatDate(m.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : <p className="admin-panel-text">No stock movements recorded yet.</p>}
          <TableToggle expanded={showAllMovements} onToggle={() => setShowAllMovements((v) => !v)} total={a?.recentMovements?.length || 0} />
      </div>
    </AdminLayout>
  );
}
