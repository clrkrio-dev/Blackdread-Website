import RoleDashboard from '../components/Dashboard/RoleDashboard';

const MENU = [
  { label: 'Dashboard', to: '/dashboard/customer', end: true },
  { label: 'Shop', to: '/shop' },
  { label: 'My Orders', to: '/dashboard/customer/orders' },
  { label: 'Profile', to: '/dashboard/customer/profile' },
];

export default function CustomerOrders() {
  return (
    <RoleDashboard panelLabel="CUSTOMER PANEL" title="My Orders" subtitle="Track your orders." menu={MENU}>
      <div className="admin-panel">
        <h2 className="admin-panel-title">Orders</h2>
        <p className="admin-panel-text">No orders yet.</p>
      </div>
    </RoleDashboard>
  );
}
