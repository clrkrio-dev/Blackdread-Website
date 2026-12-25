import AdminLayout from '../components/AdminLayout/AdminLayout';

export default function AdminDashboard() {
  return (
    <AdminLayout
      title="Dashboard"
      subtitle="Overview of store activity, orders, and catalog status."
    >
      <div className="admin-stats">
        <div className="admin-stat">
          <p className="mono admin-stat-label">PRODUCTS</p>
          <p className="admin-stat-value">9</p>
        </div>
        <div className="admin-stat">
          <p className="mono admin-stat-label">ORDERS</p>
          <p className="admin-stat-value">0</p>
        </div>
        <div className="admin-stat">
          <p className="mono admin-stat-label">CUSTOMERS</p>
          <p className="admin-stat-value">—</p>
        </div>
        <div className="admin-stat">
          <p className="mono admin-stat-label">PAYMENTS</p>
          <p className="admin-stat-value">—</p>
        </div>
      </div>

      <div className="admin-panel">
        <h2 className="admin-panel-title">Welcome to the admin panel</h2>
        <p className="admin-panel-text">
          Use the main menu to manage products, categories, inventory, orders, payments, and customers.
        </p>
      </div>
    </AdminLayout>
  );
}
