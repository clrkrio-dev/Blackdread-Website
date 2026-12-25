import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { dashboardPathForRole } from '../components/ProtectedRoute/ProtectedRoute';

// /home lands here: send the signed-in user to their role dashboard.
export default function DashboardRedirect() {
  const { user } = useAuth();
  const location = useLocation();
  const role = user?.role || 'CUSTOMER';
  const to = `${dashboardPathForRole(role)}${location.search || ''}${location.hash || ''}`;
  return <Navigate to={to} replace />;
}
