import { useState } from 'react';
const EMPTY_LIST = [];
import AdminLayout from '../../components/AdminLayout/AdminLayout';
import { AdminFeedback, StatusBadge, TableToggle } from '../../components/AdminLayout/AdminData';
import { useAdminFetch } from '../../hooks/useAdminFetch';
import { fetchCustomers } from '../../services/admin';
import { formatDate } from '../../utils/format';

export default function AdminCustomers() {
  const [searchInput, setSearchInput] = useState('');
  const [search, setSearch] = useState('');
  const [expanded, setExpanded] = useState(false);
  const { data, loading, error } = useAdminFetch(() => fetchCustomers(search), [search]);
  const customers = data || EMPTY_LIST;

  return (
    <AdminLayout title="Customers" subtitle="Customer accounts registered in the store.">
      <form className="admin-toolbar" onSubmit={(e) => { e.preventDefault(); setSearch(searchInput.trim()); }}>
        <input className="admin-input" type="search" placeholder="Search name or email…" value={searchInput} onChange={(e) => setSearchInput(e.target.value)} aria-label="Search customers" />
        <button type="submit" className="admin-btn admin-btn-ghost admin-btn-sm">Search</button>
        <span className="mono" style={{ color: 'var(--dim)' }}>{customers.length} customers</span>
      </form>
      <AdminFeedback loading={loading} error={error} empty={!loading && !error && customers.length === 0} emptyText="No customers found." />
      {customers.length > 0 && (
        <>
          <div className="admin-table-wrap">
          <table className="admin-table">
            <thead><tr><th>Customer</th><th>Email</th><th>Role</th><th>Orders</th><th>Saved addresses</th><th>Joined</th></tr></thead>
            <tbody>
              {(expanded ? customers : customers.slice(0, 10)).map((c) => (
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
        <TableToggle expanded={expanded} onToggle={() => setExpanded((v) => !v)} total={customers.length} preview={10} />
        </>
      )}
    </AdminLayout>
  );
}
