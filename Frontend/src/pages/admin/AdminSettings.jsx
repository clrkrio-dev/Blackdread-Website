import { useState } from 'react';
import AdminLayout from '../../components/AdminLayout/AdminLayout';
import { AdminFeedback, AdminGrid, StatusBadge, TableToggle } from '../../components/AdminLayout/AdminData';
import { useAdminFetch } from '../../hooks/useAdminFetch';
import { fetchAnalytics } from '../../services/admin';
import { api } from '../../utils/api';

// Settings currently show live system status (API health + database counts
// by role/table). Editable store settings will live here as they are added.
export default function AdminSettings() {
  const [expanded, setExpanded] = useState(false);
  const { data: a, loading, error } = useAdminFetch(() => fetchAnalytics(), []);
  const { data: health, loading: healthLoading } = useAdminFetch(async () => {
    const { data } = await api.get('/api/health');
    return data;
  }, []);
  const countRows = a ? [
    { label: 'Products', value: a.products?.total ?? 0 },
    { label: 'Variants', value: a.variants?.total ?? 0 },
    { label: 'Orders', value: a.orders?.total ?? 0 },
    { label: 'Payments', value: a.payments?.total ?? 0 },
    { label: 'Recent stock movements shown', value: a.recentMovements?.length ?? 0 },
  ] : [];

  return (
    <AdminLayout title="Settings" subtitle="System status for the store and database.">
      <AdminFeedback loading={loading || healthLoading} error={error || ''} empty={!loading && !a && !error} emptyText="No system data yet." />

      <AdminGrid>
        <div className="admin-panel">
          <h2 className="admin-panel-title">API status</h2>
          <ul className="admin-list">
            <li><span>Server</span><StatusBadge tone={health?.success ? 'good' : undefined}>{healthLoading ? 'Checking…' : health?.success ? 'Running' : 'Unavailable'}</StatusBadge></li>
            <li><span>Environment</span><span className="mono">{health?.environment || '—'}</span></li>
            <li><span>Message</span><span className="mono">{health?.message || '—'}</span></li>
          </ul>
        </div>

        <div className="admin-panel">
          <h2 className="admin-panel-title">Users by role</h2>
          {a?.usersByRole?.length ? (
            <ul className="admin-list">
              {a.usersByRole.map((u) => (
                <li key={u.role}><span>{u.role}</span><StatusBadge>{u.count}</StatusBadge></li>
              ))}
            </ul>
          ) : <p className="admin-panel-text">No users yet.</p>}
        </div>
      </AdminGrid>

      <div className="admin-panel">
        <h2 className="admin-panel-title">Database counts</h2>
        {a ? (
          <div className="admin-table-wrap" style={{ border: 0, marginBottom: 0 }}>
            <table className="admin-table">
              <thead><tr><th>Table</th><th>Records</th></tr></thead>
              <tbody>
                {(expanded ? countRows : countRows.slice(0, 3)).map((row) => (
                  <tr key={row.label}><td>{row.label}</td><td>{row.value}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : <p className="admin-panel-text">No database counts available.</p>}
        <TableToggle expanded={expanded} onToggle={() => setExpanded((v) => !v)} total={countRows.length} preview={3} />
      </div>
    </AdminLayout>
  );
}
