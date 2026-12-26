import RoleSectionPage from '../../components/Dashboard/RoleSectionPage';
import { OWNER_MENU } from '../../utils/roles';

export default function OwnerSettings() {
  return <RoleSectionPage panelLabel="OWNER PANEL" title="Settings" subtitle="Manage business and system settings." menu={OWNER_MENU} />;
}
