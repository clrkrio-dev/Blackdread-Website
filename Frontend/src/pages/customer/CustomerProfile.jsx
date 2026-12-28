import { Link } from 'react-router-dom';
import RoleSectionPage from '../../components/Dashboard/RoleSectionPage';
import AccountDetails from '../../components/Dashboard/AccountDetails';
import { useAuth } from '../../hooks/useAuth';
import { CUSTOMER_MENU } from '../../utils/roles';

export default function CustomerProfile() {
  const { user } = useAuth();
  return (
    <RoleSectionPage panelLabel="CUSTOMER PANEL" title="My Account" subtitle="Profile, addresses, orders, and wishlist." menu={CUSTOMER_MENU}>
      <AccountDetails />

      <div className="admin-panel">
        <h2 className="admin-panel-title">Profile management</h2>
        <p className="admin-panel-text">Signed in as <strong>{user?.name}</strong> ({user?.email}). Contact support to update account details.</p>
      </div>

      <div className="admin-panel">
        <h2 className="admin-panel-title">Saved addresses</h2>
        <p className="admin-panel-text">No saved addresses yet. Your shipping address is entered at checkout and saved with each order.</p>
      </div>

      <div className="admin-panel">
        <h2 className="admin-panel-title">Order history & tracking</h2>
        <p className="admin-panel-text">View your placed orders, payment status, and delivery progress.</p>
        <p style={{ marginTop: '.75rem' }}><Link className="mono" to="/dashboard/customer/orders">Go to My Orders →</Link></p>
      </div>

      <div className="admin-panel">
        <h2 className="admin-panel-title">Wishlist</h2>
        <p className="admin-panel-text">Save pieces you want to come back to.</p>
        <p style={{ marginTop: '.75rem' }}><Link className="mono" to="/dashboard/customer/wishlist">Open Wishlist →</Link></p>
      </div>
    </RoleSectionPage>
  );
}
