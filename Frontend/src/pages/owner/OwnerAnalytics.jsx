import RoleSectionPage from '../../components/Dashboard/RoleSectionPage';
import { OWNER_MENU } from '../../utils/roles';

export default function OwnerAnalytics() {
  return <RoleSectionPage panelLabel="OWNER PANEL" title="Analytics" subtitle="View business performance, revenue, and insights." menu={OWNER_MENU} />;
}
