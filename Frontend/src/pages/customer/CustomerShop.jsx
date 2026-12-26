import RoleDashboard from '../../components/Dashboard/RoleDashboard';
import Shop from '../../components/Shop/Shop';
import { CUSTOMER_MENU } from '../../utils/roles';

// Customer-side shop (CUSTOMER only), kept inside the customer dashboard shell.
export default function CustomerShop() {
  return (
    <RoleDashboard
      panelLabel="CUSTOMER PANEL"
      title="Shop"
      subtitle="Browse Drop 01 and add pieces to your bag."
      menu={CUSTOMER_MENU}
    >
      <Shop embedded />
    </RoleDashboard>
  );
}
