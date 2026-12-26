import RoleSectionPage from '../../components/Dashboard/RoleSectionPage';
import AnalyticsContent from '../../components/AdminLayout/AnalyticsContent';
import { useAdminFetch } from '../../hooks/useAdminFetch';
import { fetchOwnerAnalytics } from '../../services/admin';
import { OWNER_MENU } from '../../utils/roles';

export default function OwnerAnalytics() {
  const { data, loading, error } = useAdminFetch(() => fetchOwnerAnalytics(), []);
  return (
    <RoleSectionPage panelLabel="OWNER PANEL" title="Analytics" subtitle="View business performance, revenue, and insights." menu={OWNER_MENU}>
      <AnalyticsContent data={data} loading={loading} error={error} />
    </RoleSectionPage>
  );
}
