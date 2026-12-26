import { Link } from 'react-router-dom';
import RoleDashboard from '../../components/Dashboard/RoleDashboard';
import { useAuth } from '../../hooks/useAuth';
import { CUSTOMER_MENU } from '../../utils/roles';

// Customer dashboard (CUSTOMER only): own account, orders, and shopping.
export default function CustomerDashboard() {
  const { user } = useAuth();
  const links = [
    { to: '/dashboard/customer/shop', label: 'Shop the drop', text: 'Browse products and add pieces to your bag.' },
    { to: '/dashboard/customer/orders', label: 'My orders', text: 'Track the orders you have placed.' },
    { to: '/dashboard/customer/profile', label: 'Profile', text: 'View your account details.' },
  ];
  return (
    <RoleDashboard
      panelLabel="CUSTOMER PANEL"
      title="My Dashboard"
      subtitle="Manage your account, orders, and shopping activity."
      menu={CUSTOMER_MENU}
    >
      <div className="admin-panel">
        <h2 className="admin-panel-title">Welcome{user?.name ? `, ${user.name}` : ''}</h2>
        <p className="admin-panel-text">Browse the drop, track your orders, and manage your profile from here.</p>
      </div>
      <div className="admin-panel">
        <h2 className="admin-panel-title">Quick links</h2>
        <ul className="admin-list">
          {links.map((item) => (
            <li key={item.to}>
              <Link to={item.to}><strong>{item.label}</strong></Link>
              <span className="admin-panel-text"> — {item.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </RoleDashboard>
  );
}
