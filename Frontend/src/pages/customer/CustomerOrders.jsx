import RoleSectionPage from '../../components/Dashboard/RoleSectionPage';
import { AdminFeedback, OrdersTable } from '../../components/AdminLayout/AdminData';
import { useAdminFetch } from '../../hooks/useAdminFetch';
import { fetchMyOrders } from '../../services/orders';
import { CUSTOMER_MENU } from '../../utils/roles';

// The signed-in customer's own orders (GET /api/orders/mine).
export default function CustomerOrders() {
  const { data, loading, error } = useAdminFetch(() => fetchMyOrders(), []);
  const orders = data || [];
  return (
    <RoleSectionPage panelLabel="CUSTOMER PANEL" title="My Orders" subtitle="Track your orders and payment confirmation." menu={CUSTOMER_MENU}>
      <AdminFeedback loading={loading} error={error} empty={!loading && !error && orders.length === 0} emptyText="No orders yet. Place an order from your bag." />
      <OrdersTable orders={orders} />
      <div className="admin-panel" style={{ marginTop: '1rem' }}>
        <h2 className="admin-panel-title">Payments</h2>
        <p className="admin-panel-text">Supported methods: Cash on Delivery, GCash, Maya, Online banking. Payment confirmation appears on your order after it is recorded.</p>
      </div>
    </RoleSectionPage>
  );
}
