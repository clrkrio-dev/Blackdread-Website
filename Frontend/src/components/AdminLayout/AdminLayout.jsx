import { NavLink, useNavigate } from 'react-router-dom';
import LandingHeader from '../LandingHeader/LandingHeader';
import Footer from '../Footer/Footer';
import { useAuth } from '../../hooks/useAuth';
import './AdminLayout.css';

const MAIN_MENU = [
  { label: 'Dashboard', to: '/admin' },
  { label: 'Products', to: '/admin/products' },
  { label: 'Categories', to: '/admin/categories' },
  { label: 'Inventory', to: '/admin/inventory' },
  { label: 'Orders', to: '/admin/orders' },
  { label: 'Payments', to: '/admin/payments' },
  { label: 'Customers', to: '/admin/customers' },
];

const SYSTEM_MENU = [
  { label: 'Analytics', to: '/admin/analytics' },
  { label: 'Settings', to: '/admin/settings' },
  { label: 'Admin Profile', to: '/admin/profile' },
];

export default function AdminLayout({ title, subtitle, children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const onLogout = async () => {
    await logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className="admin-shell-page">
      <LandingHeader />
      <div className="admin-shell">
        <aside className="admin-side" aria-label="Admin menu">
          <div className="admin-side-top">
            <p className="mono admin-side-role">{user?.role || 'ADMIN'} PANEL</p>
          </div>

          <nav className="admin-nav" aria-label="Main menu">
            <p className="mono admin-nav-group">MAIN MENU</p>
            {MAIN_MENU.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/admin'}
                className={({ isActive }) => `admin-nav-link${isActive ? ' active' : ''}`}
              >
                <span>{item.label}</span>
                <span className="mono admin-nav-path">{item.to}</span>
              </NavLink>
            ))}

            <p className="mono admin-nav-group">SYSTEM</p>
            {SYSTEM_MENU.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `admin-nav-link${isActive ? ' active' : ''}`}
              >
                <span>{item.label}</span>
                <span className="mono admin-nav-path">{item.to}</span>
              </NavLink>
            ))}

            <button type="button" className="admin-nav-link admin-logout" onClick={onLogout}>
              <span>Logout</span>
              <span className="mono admin-nav-path">/logout</span>
            </button>
          </nav>
        </aside>

        <div className="admin-main">
          <header className="admin-main-head">
            <div>
              <p className="mono admin-eyebrow">Blackdread / Admin</p>
              <h1 className="admin-title">{title}</h1>
              {subtitle && <p className="admin-sub">{subtitle}</p>}
            </div>
            {user && (
              <div className="admin-user mono">
                <span className="admin-user-name">{user.name}</span>
                <span>{user.email}</span>
              </div>
            )}
          </header>
          <div className="admin-content">{children}</div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
