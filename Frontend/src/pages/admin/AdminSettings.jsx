import AdminLayout from '../../components/AdminLayout/AdminLayout';
import SettingsContent from '../../components/AdminLayout/SettingsContent';
import { useAdminFetch } from '../../hooks/useAdminFetch';
import { fetchSettings, updateSetting } from '../../services/admin';
import { api } from '../../utils/api';

export default function AdminSettings() {
  const { data: status, loading, error, reload } = useAdminFetch(() => fetchSettings('admin'), []);
  const { data: health, loading: healthLoading } = useAdminFetch(async () => {
    const { data } = await api.get('/api/health');
    return data;
  }, []);

  const onSave = async (key, value) => {
    await updateSetting('admin', key, value);
    reload();
  };

  return (
    <AdminLayout title="Settings" subtitle="Store settings and live system status.">
      <SettingsContent
        status={status}
        loading={loading}
        error={error}
        health={health}
        healthLoading={healthLoading}
        onSave={onSave}
      />
    </AdminLayout>
  );
}
