import RoleSectionPage from '../../components/Dashboard/RoleSectionPage';
import { AdminFeedback, PaymentsTable } from '../../components/AdminLayout/AdminData';
import { useAdminFetch } from '../../hooks/useAdminFetch';
import { fetchOwnerPayments } from '../../services/admin';
import { OWNER_MENU } from '../../utils/roles';

export default function OwnerPayments() {
  const { data, loading, error } = useAdminFetch(() => fetchOwnerPayments(), []);
  const payments = data || [];
  return (
    <RoleSectionPage panelLabel="OWNER PANEL" title="Payments" subtitle="Review payment records and revenue." menu={OWNER_MENU}>
      <AdminFeedback loading={loading} error={error} empty={!loading && !error && payments.length === 0} emptyText="No payments recorded yet." />
      <PaymentsTable payments={payments} />
    </RoleSectionPage>
  );
}
