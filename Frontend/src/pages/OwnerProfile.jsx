import RoleDashboard from '../components/Dashboard/RoleDashboard';
import { useAuth } from '../hooks/useAuth';

const MENU = [
  { label: 'Dashboard', to: '/dashboard/owner', end: true },
  { label: 'Products', to: '/admin/products' },
  { label: 'Orders', to: '/admin/orders' },
  { label: 'Customers', to: '/admin/customers' },
  { label: 'Analytics', to: '/admin/analytics' },
  { label: 'Settings', to: '/admin/settings' },
  { label: 'Profile', to: '/dashboard/owner/profile' },
];

export default function OwnerProfile() {
  const { user } = useAuth();
  return (
    <RoleDashboard panelLabel="OWNER PANEL" title="Profile" subtitle="Your account details." menu={MENU}>
      <div className="admin-panel">
        <h2 className="admin-panel-title">Account</h2>
        <p className="admin-panel-text">Name: {user?.name || '—'}</p>
        <p className="admin-panel-text">Email: {user?.email || '—'}</p>
        <p className="admin-panel-text">Role: {user?.role || '—'}</p>
      </div>
    </RoleDashboard>
  );
}
