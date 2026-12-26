import RoleSectionPage from '../../components/Dashboard/RoleSectionPage';
import { CUSTOMER_MENU } from '../../utils/roles';

export default function CustomerWishlist() {
  return (
    <RoleSectionPage panelLabel="CUSTOMER PANEL" title="Wishlist" subtitle="Save pieces you want to come back to." menu={CUSTOMER_MENU}>
      <div className="admin-panel">
        <h2 className="admin-panel-title">Wishlist</h2>
        <p className="admin-panel-text">Your wishlist is empty. Browse the shop to find pieces you like.</p>
      </div>
    </RoleSectionPage>
  );
}
