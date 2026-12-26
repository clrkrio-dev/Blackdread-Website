import RoleSectionPage from '../../components/Dashboard/RoleSectionPage';
import { OWNER_MENU } from '../../utils/roles';

export default function OwnerOrders() {
  return <RoleSectionPage panelLabel="OWNER PANEL" title="Orders" subtitle="Review all customer orders." menu={OWNER_MENU} />;
}
