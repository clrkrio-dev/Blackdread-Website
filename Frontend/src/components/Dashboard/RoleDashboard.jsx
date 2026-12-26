import LandingHeader from '../LandingHeader/LandingHeader';
import Footer from '../Footer/Footer';
import { useAuth } from '../../hooks/useAuth';
import '../AdminLayout/AdminLayout.css';

// Role dashboard shell: like AdminLayout, the panel menu lives in the
// header's Explore sidebar instead of a permanent side column.
export default function RoleDashboard({ panelLabel, title, subtitle, menu, children }) {
  const { user } = useAuth();

  const menuGroups = [
    {
      label: 'MAIN MENU',
      items: [...menu, { label: 'Logout', action: 'logout' }],
    },
  ];

  return (
    <div className="admin-shell-page">
      <LandingHeader menuKicker={panelLabel} menuGroups={menuGroups} />
      <main className="admin-main">
        <header className="admin-main-head">
          <div>
            <p className="mono admin-eyebrow">Blackdread / {panelLabel}</p>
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
