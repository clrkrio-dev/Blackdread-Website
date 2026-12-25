import RoleDashboard from '../components/Dashboard/RoleDashboard';
import { useAuth } from '../hooks/useAuth';

const MENU = [
  { label: 'Dashboard', to: '/dashboard/customer', end: true },
  { label: 'Shop', to: '/shop' },
  { label: 'My Orders', to: '/dashboard/customer/orders' },
  { label: 'Profile', to: '/dashboard/customer/profile' },
];

export default function CustomerProfile() {
  const { user } = useAuth();
  return (
    <RoleDashboard panelLabel="CUSTOMER PANEL" title="Profile" subtitle="Your account details." menu={MENU}>
      <div className="admin-panel">
        <h2 className="admin-panel-title">Account</h2>
        <p className="admin-panel-text">Name: {user?.name || '—'}</p>
        <p className="admin-panel-text">Email: {user?.email || '—'}</p>
        <p className="admin-panel-text">Role: {user?.role || '—'}</p>
      </div>
    </RoleDashboard>
  );
}
