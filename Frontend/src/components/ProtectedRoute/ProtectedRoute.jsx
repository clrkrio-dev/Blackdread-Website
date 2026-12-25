import { Navigate, useLocation } from 'react-router-dom';
import PageShell from '../PageShell/PageShell';
import { useAuth } from '../../hooks/useAuth';

export function dashboardPathForRole(role) {
  if (role === 'OWNER') return '/dashboard/owner';
  if (role === 'ADMIN') return '/dashboard/admin';
  return '/dashboard/customer';
}

// Guards a page behind sign-in and (optionally) specific roles.
// - loading: show a checking message
// - no session: redirect to /login, remembering the intended destination
// - wrong role: redirect to the user's own dashboard
export default function ProtectedRoute({ children, roles }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <PageShell>
        <section className="sec">
          <div className="wrap">
            <p className="mono dim">Checking your session…</p>
          </div>
        </section>
      </PageShell>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (roles && !roles.includes(user.role)) {
    return <Navigate to={dashboardPathForRole(user.role)} replace />;
  }

  return children;
}
