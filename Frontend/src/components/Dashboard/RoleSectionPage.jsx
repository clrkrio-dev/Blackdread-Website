import RoleDashboard from './RoleDashboard';

// One-liner section page inside a role dashboard (placeholder panel unless
// children are provided), so owner/customer sub-pages don't repeat layout code.
export default function RoleSectionPage({ panelLabel, menu, title, subtitle, children }) {
  return (
    <RoleDashboard panelLabel={panelLabel} title={title} subtitle={subtitle} menu={menu}>
      {children || (
        <div className="admin-panel">
          <h2 className="admin-panel-title">{title}</h2>
          <p className="admin-panel-text">
            This section is ready for {title.toLowerCase()} management.
          </p>
        </div>
      )}
    </RoleDashboard>
  );
}
