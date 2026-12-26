import RoleSectionPage from '../../components/Dashboard/RoleSectionPage';
import { OWNER_MENU } from '../../utils/roles';

export default function OwnerCustomers() {
  return <RoleSectionPage panelLabel="OWNER PANEL" title="Customers" subtitle="Oversee customer accounts." menu={OWNER_MENU} />;
}
