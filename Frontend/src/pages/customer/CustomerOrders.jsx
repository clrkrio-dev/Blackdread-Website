import RoleSectionPage from '../../components/Dashboard/RoleSectionPage';
import { CUSTOMER_MENU } from '../../utils/roles';

export default function CustomerOrders() {
  return (
    <RoleSectionPage panelLabel="CUSTOMER PANEL" title="My Orders" subtitle="Track your orders." menu={CUSTOMER_MENU}>
      <div className="admin-panel">
        <h2 className="admin-panel-title">Orders</h2>
        <p className="admin-panel-text">No orders yet.</p>
      </div>
    </RoleSectionPage>
  );
}
