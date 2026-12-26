import { Link } from 'react-router-dom';

// Shared bits for admin tables/lists: loading/error/empty states and badges.

export function AdminFeedback({ loading, error, empty, emptyText = 'Nothing here yet.' }) {
  if (loading) return <p className="mono admin-note">Loading…</p>;
  if (error) return <p className="mono admin-note admin-note-error" role="alert">{error}</p>;
  if (empty) return <p className="mono admin-note">{emptyText}</p>;
  return null;
}

export function StatusBadge({ children, tone }) {
  const cls = tone ? `admin-badge is-${tone}` : 'admin-badge';
  return <span className={cls}>{children}</span>;
}

// Two-panel grid used by dashboard/analytics pages.
export function AdminGrid({ children }) {
  return <div className="admin-grid-2">{children}</div>;
}

export function PanelLink({ to, children }) {
  return (
    <Link className="mono admin-panel-link" to={to}>
      {children}
    </Link>
  );
}
