import Button from '../Button/Button';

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

// "See entire list" toggle shown under tables/lists longer than the preview.
// Hidden when the whole list already fits in the preview.
export function TableToggle({ expanded, onToggle, total, preview = 5 }) {
  if (!total || total <= preview) return null;
  return (
    <div className="admin-table-toggle-wrap">
      <button
        type="button"
        className="admin-btn admin-btn-ghost admin-btn-sm"
        aria-expanded={expanded}
        onClick={onToggle}
      >
        {expanded ? `Show less (${preview})` : `See entire list (${total})`}
      </button>
    </div>
  );
}

// Panel call-to-action link, rendered with the system Button design
// (solid by default, or ghost) at admin scale via .admin-panel-link.
export function PanelLink({ to, variant = 'solid', inline = false, children }) {
  const cls = inline ? 'admin-panel-link admin-panel-link-inline' : 'admin-panel-link';
  return (
    <Button to={to} variant={variant} className={cls}>
      {children}
    </Button>
  );
}
