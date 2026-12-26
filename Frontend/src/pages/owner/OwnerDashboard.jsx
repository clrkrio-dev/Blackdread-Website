import RoleDashboard from '../../components/Dashboard/RoleDashboard';
import { OWNER_MENU } from '../../utils/roles';

// Owner dashboard (OWNER only): business overview — analytics, orders,
// payments, customers, and settings under the owner base.
export default function OwnerDashboard() {
  return (
    <RoleDashboard
      panelLabel="OWNER PANEL"
      title="Owner Dashboard"
      subtitle="Full business overview across orders, payments, customers, and settings."
      menu={OWNER_MENU}
    >
      <div className="admin-stats">
        <div className="admin-stat"><p className="mono admin-stat-label">ORDERS</p><p className="admin-stat-value">—</p></div>
        <div className="admin-stat"><p className="mono admin-stat-label">PAYMENTS</p><p className="admin-stat-value">—</p></div>
        <div className="admin-stat"><p className="mono admin-stat-label">CUSTOMERS</p><p className="admin-stat-value">—</p></div>
        <div className="admin-stat"><p className="mono admin-stat-label">REVENUE</p><p className="admin-stat-value">—</p></div>
      </div>
      <div className="admin-panel">
        <h2 className="admin-panel-title">Owner overview</h2>
        <p className="admin-panel-text">Review business performance, orders, and payments, and manage store settings.</p>
      </div>
    </RoleDashboard>
  );
}
