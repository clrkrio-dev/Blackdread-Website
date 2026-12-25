import { useAuth } from '../../hooks/useAuth';
import AdminLayout from '../../components/AdminLayout/AdminLayout';

export default function AdminProfile() {
  const { user } = useAuth();
  return (
    <AdminLayout title="Admin Profile" subtitle="Your account details.">
      <div className="admin-panel">
        <h2 className="admin-panel-title">Profile</h2>
        <p className="admin-panel-text">Name: {user?.name || '—'}</p>
        <p className="admin-panel-text">Email: {user?.email || '—'}</p>
        <p className="admin-panel-text">Role: {user?.role || '—'}</p>
      </div>
    </AdminLayout>
  );
}
