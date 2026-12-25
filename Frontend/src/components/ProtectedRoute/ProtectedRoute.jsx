import { Navigate, useLocation } from 'react-router-dom';
import PageShell from '../PageShell/PageShell';
import { useAuth } from '../../hooks/useAuth';

// Guards a page behind sign-in (used for the main dashboard at /home):
// while the session check runs, show a checking message; visitors with no
// account/session are redirected to /login, remembering where they were
// headed so login can send them straight back afterwards.
export default function ProtectedRoute({ children }) {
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

  return children;
}
