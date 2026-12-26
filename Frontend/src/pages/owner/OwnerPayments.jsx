import RoleSectionPage from '../../components/Dashboard/RoleSectionPage';
import { OWNER_MENU } from '../../utils/roles';

export default function OwnerPayments() {
  return <RoleSectionPage panelLabel="OWNER PANEL" title="Payments" subtitle="Review payment records and revenue." menu={OWNER_MENU} />;
}
