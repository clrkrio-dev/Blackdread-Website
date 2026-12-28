import RoleDashboard from './RoleDashboard';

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
