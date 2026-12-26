import RoleSectionPage from '../../components/Dashboard/RoleSectionPage';
import SettingsContent from '../../components/AdminLayout/SettingsContent';
import { useAdminFetch } from '../../hooks/useAdminFetch';
import { fetchSettings, updateSetting } from '../../services/admin';
import { OWNER_MENU } from '../../utils/roles';

export default function OwnerSettings() {
  const { data: status, loading, error, reload } = useAdminFetch(() => fetchSettings('owner'), []);

  const onSave = async (key, value) => {
    await updateSetting('owner', key, value);
    reload();
  };

  return (
    <RoleSectionPage panelLabel="OWNER PANEL" title="Settings" subtitle="Manage business and system settings." menu={OWNER_MENU}>
      <SettingsContent status={status} loading={loading} error={error} onSave={onSave} />
    </RoleSectionPage>
  );
}
