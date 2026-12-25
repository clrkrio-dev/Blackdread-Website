import RoleDashboard from '../components/Dashboard/RoleDashboard';

const MENU = [
  { label: 'Dashboard', to: '/dashboard/owner', end: true },
  { label: 'Products', to: '/admin/products' },
  { label: 'Orders', to: '/admin/orders' },
  { label: 'Customers', to: '/admin/customers' },
  { label: 'Analytics', to: '/admin/analytics' },
  { label: 'Settings', to: '/admin/settings' },
  { label: 'Profile', to: '/dashboard/owner/profile' },
];

export default function OwnerDashboard() {
  return (
    <RoleDashboard
      panelLabel="OWNER PANEL"
      title="Owner Dashboard"
      subtitle="Full business overview across products, orders, and team access."
      menu={MENU}
    >
      <div className="admin-stats">
        <div className="admin-stat"><p className="mono admin-stat-label">PRODUCTS</p><p className="admin-stat-value">—</p></div>
        <div className="admin-stat"><p className="mono admin-stat-label">ORDERS</p><p className="admin-stat-value">—</p></div>
        <div className="admin-stat"><p className="mono admin-stat-label">CUSTOMERS</p><p className="admin-stat-value">—</p></div>
        <div className="admin-stat"><p className="mono admin-stat-label">REVENUE</p><p className="admin-stat-value">—</p></div>
      </div>
      <div className="admin-panel">
        <h2 className="admin-panel-title">Owner overview</h2>
        <p className="admin-panel-text">Manage the business, review performance, and control store access.</p>
      </div>
    </RoleDashboard>
  );
}
