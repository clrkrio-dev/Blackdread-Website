import AdminLayout from '../../components/AdminLayout/AdminLayout';
import AnalyticsContent from '../../components/AdminLayout/AnalyticsContent';
import { useAdminFetch } from '../../hooks/useAdminFetch';
import { fetchAnalytics } from '../../services/admin';

export default function AdminAnalytics() {
  const { data, loading, error } = useAdminFetch(() => fetchAnalytics(), []);
  return (
    <AdminLayout title="Analytics" subtitle="Catalog, inventory, orders, payments, and users at a glance.">
      <AnalyticsContent data={data} loading={loading} error={error} />
    </AdminLayout>
  );
}
