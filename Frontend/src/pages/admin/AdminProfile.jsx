import AdminLayout from '../../components/AdminLayout/AdminLayout';
import AccountDetails from '../../components/Dashboard/AccountDetails';

export default function AdminProfile() {
  return (
    <AdminLayout title="Admin Profile" subtitle="Your account details.">
      <AccountDetails />
    </AdminLayout>
  );
}
