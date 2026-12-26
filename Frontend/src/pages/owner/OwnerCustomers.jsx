import RoleSectionPage from '../../components/Dashboard/RoleSectionPage';
import { AdminFeedback, CustomersTable } from '../../components/AdminLayout/AdminData';
import { useAdminFetch } from '../../hooks/useAdminFetch';
import { fetchOwnerCustomers } from '../../services/admin';
import { OWNER_MENU } from '../../utils/roles';

export default function OwnerCustomers() {
  const { data, loading, error } = useAdminFetch(() => fetchOwnerCustomers(), []);
  const customers = data || [];
  return (
    <RoleSectionPage panelLabel="OWNER PANEL" title="Customers" subtitle="Oversee customer accounts." menu={OWNER_MENU}>
      <AdminFeedback loading={loading} error={error} empty={!loading && !error && customers.length === 0} emptyText="No customers found." />
      <CustomersTable customers={customers} />
    </RoleSectionPage>
  );
}
