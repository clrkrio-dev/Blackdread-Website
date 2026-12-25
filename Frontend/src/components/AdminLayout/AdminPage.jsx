import AdminLayout from './AdminLayout';

export default function AdminPage({ title, subtitle, children }) {
  return (
    <AdminLayout title={title} subtitle={subtitle}>
      {children || (
        <div className="admin-panel">
          <h2 className="admin-panel-title">{title}</h2>
          <p className="admin-panel-text">
            This section is ready for {title.toLowerCase()} management.
          </p>
        </div>
      )}
    </AdminLayout>
  );
}
