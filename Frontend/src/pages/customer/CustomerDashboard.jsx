import RoleDashboard from '../../components/Dashboard/RoleDashboard';
import { useAuth } from '../../hooks/useAuth';
import { CUSTOMER_MENU } from '../../utils/roles';

// Customer dashboard (CUSTOMER only): own account, orders, and shopping.
export default function CustomerDashboard() {
  const { user } = useAuth();
  return (
    <RoleDashboard
      panelLabel="CUSTOMER PANEL"
      title="My Dashboard"
      subtitle="Manage your account, orders, and shopping activity."
      menu={CUSTOMER_MENU}
    >
      <div className="admin-panel">
        <h2 className="admin-panel-title">Welcome{user?.name ? `, ${user.name}` : ''}</h2>
        <p className="admin-panel-text">Browse the drop, track your orders, and manage your profile from here.</p>
      </div>
      <div className="admin-panel">
        <h2 className="admin-panel-title">Quick links</h2>
        <p className="admin-panel-text">Use the menu to open the shop, view your orders, or update your profile.</p>
      </div>
    </RoleDashboard>
  );
}
