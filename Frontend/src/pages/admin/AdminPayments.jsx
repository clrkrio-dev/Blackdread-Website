import { useMemo, useState } from 'react';
const EMPTY_LIST = [];
import AdminLayout from '../../components/AdminLayout/AdminLayout';
import { AdminFeedback, StatusBadge, TableToggle } from '../../components/AdminLayout/AdminData';
import { useAdminFetch } from '../../hooks/useAdminFetch';
import { fetchPayments } from '../../services/admin';
import { peso, formatDate } from '../../utils/format';

export default function AdminPayments() {
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(false);
  const { data, loading, error } = useAdminFetch(() => fetchPayments(), []);
  const payments = data || EMPTY_LIST;

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return payments;
    return payments.filter((p) => [p.provider, p.status, p.order?.orderNumber, p.providerReference]
      .filter(Boolean).join(' ').toLowerCase().includes(q));
  }, [payments, query]);

  return (
    <AdminLayout title="Payments" subtitle="Payment attempts and provider records, newest first.">
      <div className="admin-toolbar">
        <input className="admin-input" type="search" placeholder="Search provider, status, order #…" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search payments" />
        <span className="mono" style={{ color: 'var(--dim)' }}>{visible.length} payments</span>
      </div>
      <AdminFeedback loading={loading} error={error} empty={!loading && !error && visible.length === 0} emptyText="No payments recorded yet." />
      {visible.length > 0 && (
        <>
          <div className="admin-table-wrap">
          <table className="admin-table">
            <thead><tr><th>Provider</th><th>Status</th><th>Amount</th><th>Order</th><th>Reference</th><th>Paid / Created</th></tr></thead>
            <tbody>
              {(expanded ? visible : visible.slice(0, 10)).map((p) => (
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
        <TableToggle expanded={expanded} onToggle={() => setExpanded((v) => !v)} total={visible.length} preview={10} />
        </>
      )}
    </AdminLayout>
  );
}
