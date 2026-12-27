import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import PageShell from '../../components/PageShell/PageShell';
import { useAuth } from '../../hooks/useAuth';

export default function LogoutPage() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      await logout();
      navigate('/login', { replace: true });
    })();
  }, [logout, navigate]);

  return (
    <PageShell>
      <section className="sec">
        <div className="wrap">
          <p className="mono dim">Signing you out…</p>
        </div>
      </section>
    </PageShell>
  );
}
