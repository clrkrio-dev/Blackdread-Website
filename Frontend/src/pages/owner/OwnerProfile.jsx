import RoleSectionPage from '../../components/Dashboard/RoleSectionPage';
import AccountDetails from '../../components/Dashboard/AccountDetails';
import { OWNER_MENU } from '../../utils/roles';

export default function OwnerProfile() {
  return (
    <RoleSectionPage panelLabel="OWNER PANEL" title="Profile" subtitle="Your account details." menu={OWNER_MENU}>
      <AccountDetails />
    </RoleSectionPage>
  );
}
