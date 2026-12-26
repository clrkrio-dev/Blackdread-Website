import { useMemo, useState } from 'react';
const EMPTY_LIST = [];
import AdminLayout from '../../components/AdminLayout/AdminLayout';
import { AdminFeedback, StatusBadge, TableToggle } from '../../components/AdminLayout/AdminData';
import { useAdminFetch } from '../../hooks/useAdminFetch';
import { fetchOrders } from '../../services/admin';
import { peso, formatDate } from '../../utils/format';

export default function AdminOrders() {
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(false);
  const { data, loading, error } = useAdminFetch(() => fetchOrders(), []);
  const orders = data || EMPTY_LIST;

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return orders;
    return orders.filter((o) => [o.orderNumber, o.status, o.user?.name, o.user?.email, o.recipient]
      .filter(Boolean).join(' ').toLowerCase().includes(q));
  }, [orders, query]);

  return (
    <AdminLayout title="Orders" subtitle="All customer orders, newest first.">
      <div className="admin-toolbar">
        <input className="admin-input" type="search" placeholder="Search order #, customer, status…" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search orders" />
        <span className="mono" style={{ color: 'var(--dim)' }}>{visible.length} orders</span>
      </div>
      <AdminFeedback loading={loading} error={error} empty={!loading && !error && visible.length === 0} emptyText="No orders yet." />
      {visible.length > 0 && (
        <>
          <div className="admin-table-wrap">
          <table className="admin-table">
            <thead><tr><th>Order</th><th>Customer</th><th>Status</th><th>Items</th><th>Total</th><th>Placed</th></tr></thead>
            <tbody>
              {(expanded ? visible : visible.slice(0, 10)).map((o) => (
                <tr key={o.id}>
                  <td>{o.orderNumber}<span className="mono admin-cell-sub">{o.recipient} · {o.city}</span></td>
                  <td>{o.user?.name || '—'}<span className="mono admin-cell-sub">{o.user?.email}</span></td>
                  <td><StatusBadge>{o.status}</StatusBadge></td>
                  <td>
                    {(o.items || []).length ? (o.items || []).map((i) => `${i.productName} ×${i.quantity}`).join(', ') : (o._count?.items ?? 0)}
                  </td>
                  <td>{peso(o.total)}<span className="mono admin-cell-sub">{o.currency}</span></td>
                  <td>{formatDate(o.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <TableToggle expanded={expanded} onToggle={() => setExpanded((v) => !v)} total={visible.length} preview={10} />
        </>
      )}
    </AdminLayout>
  );
}
