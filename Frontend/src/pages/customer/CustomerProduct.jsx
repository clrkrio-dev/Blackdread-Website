import RoleDashboard from '../../components/Dashboard/RoleDashboard';
import ProductDetailsPage from '../landing/ProductDetails';
import { CUSTOMER_MENU } from '../../utils/roles';

export default function CustomerProduct() {
  return (
    <RoleDashboard
      panelLabel="CUSTOMER PANEL"
      title="Product"
      subtitle="View the piece in 3D, choose a size, and add it to your bag."
      menu={CUSTOMER_MENU}
    >
      <ProductDetailsPage bare />
    </RoleDashboard>
  );
}
