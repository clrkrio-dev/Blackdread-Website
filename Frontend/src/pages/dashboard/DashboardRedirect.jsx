import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { dashboardPathForRole } from '../../utils/roles';

export default function DashboardRedirect() {
  const { user } = useAuth();
  const location = useLocation();
  const role = user?.role || 'CUSTOMER';
  const to = `${dashboardPathForRole(role)}${location.search || ''}${location.hash || ''}`;
  return <Navigate to={to} replace />;
}
