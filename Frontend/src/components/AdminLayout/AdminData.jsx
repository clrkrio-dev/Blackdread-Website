import { useState } from 'react';
import Button from '../Button/Button';
import { peso, formatDate } from '../../utils/format';


export function AdminFeedback({ loading, error, empty, emptyText = 'Nothing here yet.' }) {
  if (loading) return <p className="mono admin-note">Loading…</p>;
  if (error) return <p className="mono admin-note admin-note-error" role="alert">{error}</p>;
  if (empty) return <p className="mono admin-note">{emptyText}</p>;
  return null;
}

export function StatusBadge({ children, tone }) {
  const cls = tone ? `admin-badge is-${tone}` : 'admin-badge';
  return <span className={cls}>{children}</span>;
}

export function AdminGrid({ children }) {
  return <div className="admin-grid-2">{children}</div>;
}

export function TableToggle({ expanded, onToggle, total, preview = 5 }) {
  if (!total || total <= preview) return null;
  return (
    <div className="admin-table-toggle-wrap">
      <button
        type="button"
        className="admin-btn admin-btn-ghost admin-btn-sm"
        aria-expanded={expanded}
        onClick={onToggle}
      >
        {expanded ? `Show less (${preview})` : `See entire list (${total})`}
      </button>
    </div>
  );
}

export function OrdersTable({ orders, preview = 10 }) {
  const [expanded, setExpanded] = useState(false);
  const rows = expanded ? orders : orders.slice(0, preview);
  if (!orders.length) return null;
  return (
    <>
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead><tr><th>Order</th><th>Customer</th><th>Status</th><th>Items</th><th>Total</th><th>Placed</th></tr></thead>
          <tbody>
            {rows.map((o) => (
              <tr key={o.id}>
                <td>{o.orderNumber}<span className="mono admin-cell-sub">{o.recipient} · {o.city}</span></td>
                <td>{o.user?.name || o.recipient || '—'}<span className="mono admin-cell-sub">{o.user?.email}</span></td>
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
      <TableToggle expanded={expanded} onToggle={() => setExpanded((v) => !v)} total={orders.length} preview={preview} />
    </>
  );
}

export function PaymentsTable({ payments, preview = 10 }) {
  const [expanded, setExpanded] = useState(false);
  const rows = expanded ? payments : payments.slice(0, preview);
  if (!payments.length) return null;
  return (
    <>
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead><tr><th>Provider</th><th>Status</th><th>Amount</th><th>Order</th><th>Reference</th><th>Paid / Created</th></tr></thead>
          <tbody>
            {rows.map((p) => (
              <tr key={p.id}>
                <td>{p.provider}</td>
                <td><StatusBadge tone={p.status === 'SUCCEEDED' ? 'good' : p.status === 'FAILED' ? 'danger' : undefined}>{p.status}</StatusBadge></td>
                <td>{peso(p.amount)}<span className="mono admin-cell-sub">{p.currency}</span></td>
                <td>{p.order?.orderNumber || '—'}</td>
                <td>{p.providerReference || '—'}</td>
                <td>{formatDate(p.paidAt || p.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <TableToggle expanded={expanded} onToggle={() => setExpanded((v) => !v)} total={payments.length} preview={preview} />
    </>
  );
}

export function CustomersTable({ customers, preview = 10 }) {
  const [expanded, setExpanded] = useState(false);
  const rows = expanded ? customers : customers.slice(0, preview);
  if (!customers.length) return null;
  return (
    <>
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead><tr><th>Customer</th><th>Email</th><th>Role</th><th>Orders</th><th>Saved addresses</th><th>Joined</th></tr></thead>
          <tbody>
            {rows.map((c) => (
              <tr key={c.id}>
                <td>{c.name}</td>
                <td>{c.email}</td>
                <td><StatusBadge>{c.role}</StatusBadge></td>
                <td>{c._count?.orders ?? 0}</td>
                <td>{c._count?.addresses ?? 0}</td>
                <td>{formatDate(c.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <TableToggle expanded={expanded} onToggle={() => setExpanded((v) => !v)} total={customers.length} preview={preview} />
    </>
  );
}

export function PanelLink({ to, variant = 'solid', inline = false, children }) {
  const cls = inline ? 'admin-panel-link admin-panel-link-inline' : 'admin-panel-link';
  return (
    <Button to={to} variant={variant} className={cls}>
      {children}
    </Button>
  );
}
