import RoleSectionPage from '../../components/Dashboard/RoleSectionPage';
import AccountDetails from '../../components/Dashboard/AccountDetails';
import { CUSTOMER_MENU } from '../../utils/roles';

export default function CustomerProfile() {
  return (
    <RoleSectionPage panelLabel="CUSTOMER PANEL" title="Profile" subtitle="Your account details." menu={CUSTOMER_MENU}>
      <AccountDetails />
    </RoleSectionPage>
  );
}
