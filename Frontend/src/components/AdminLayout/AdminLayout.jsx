import LandingHeader from '../LandingHeader/LandingHeader';
import Footer from '../Footer/Footer';
import { useAuth } from '../../hooks/useAuth';
import { ADMIN_MAIN_MENU, ADMIN_SYSTEM_MENU } from '../../utils/roles';
import './AdminLayout.css';

// The admin panel menu lives in the header's Explore sidebar
// (LandingHeader), like the landing navigation — there is no permanent
// side column on admin pages anymore.
export default function AdminLayout({ title, subtitle, children }) {
  const { user } = useAuth();

  const menuGroups = [
    { label: 'MAIN MENU', items: ADMIN_MAIN_MENU },
    {
      label: 'SYSTEM',
      items: [...ADMIN_SYSTEM_MENU, { label: 'Logout', action: 'logout' }],
    },
  ];

  return (
    <div className="admin-shell-page">
      <LandingHeader
        menuKicker={`${user?.role || 'ADMIN'} PANEL`}
        menuGroups={menuGroups}
      />
      <main className="admin-main">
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
      </main>
      <Footer />
    </div>
  );
}
