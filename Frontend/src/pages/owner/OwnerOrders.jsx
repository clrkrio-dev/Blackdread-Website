import RoleSectionPage from '../../components/Dashboard/RoleSectionPage';
import { AdminFeedback, OrdersTable } from '../../components/AdminLayout/AdminData';
import { useAdminFetch } from '../../hooks/useAdminFetch';
import { fetchOwnerOrders } from '../../services/admin';
import { OWNER_MENU } from '../../utils/roles';

export default function OwnerOrders() {
  const { data, loading, error } = useAdminFetch(() => fetchOwnerOrders(), []);
  const orders = data || [];
  return (
    <RoleSectionPage panelLabel="OWNER PANEL" title="Orders" subtitle="Review all customer orders." menu={OWNER_MENU}>
      <AdminFeedback loading={loading} error={error} empty={!loading && !error && orders.length === 0} emptyText="No orders yet." />
      <OrdersTable orders={orders} />
    </RoleSectionPage>
  );
}
