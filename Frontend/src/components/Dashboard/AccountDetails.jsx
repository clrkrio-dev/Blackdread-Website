import { useAuth } from '../../hooks/useAuth';
import { ROLE_DETAILS } from '../../utils/roles';
import { formatDate } from '../../utils/format';

// Detailed signed-in user card used by every role's profile page
// (customer / admin / owner) instead of duplicating the markup per role.
function initialsFor(user) {
  const source = (user?.name || '').trim() || (user?.email || '').split('@')[0] || 'U';
  return source
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('') || 'U';
}

export default function AccountDetails() {
  const { user } = useAuth();
  const role = user?.role || 'CUSTOMER';
  const details = ROLE_DETAILS[role] || ROLE_DETAILS.CUSTOMER;

  const rows = [
    { label: 'Full name', value: user?.name || '—' },
    { label: 'Email', value: user?.email || '—' },
    { label: 'Role', value: role },
    { label: 'Account status', value: user ? 'Active' : '—' },
    { label: 'Member since', value: formatDate(user?.createdAt) },
    { label: 'User ID', value: user?.id || '—', mono: true },
  ];

  return (
    <div className="account-card">
      <div className="account-head">
        <div className="account-avatar" aria-hidden="true">{initialsFor(user)}</div>
        <div className="account-head-main">
          <h2 className="account-name">{user?.name || 'Signed-in user'}</h2>
          <p className="account-email">{user?.email || '—'}</p>
          <p className="account-role-line">
            <span className="admin-badge is-good">{role}</span>
            <span className="mono account-status"><span className="account-dot" aria-hidden="true" /> Active</span>
          </p>
        </div>
      </div>

      <dl className="account-grid">
        {rows.map((row) => (
          <div className="account-row" key={row.label}>
            <dt className="mono account-label">{row.label}</dt>
            <dd className={row.mono ? 'mono account-value account-value-id' : 'account-value'}>{row.value}</dd>
          </div>
        ))}
      </dl>

      <div className="account-role">
        <h3 className="account-role-title">{details.title}</h3>
        <p className="account-role-text">{details.description}</p>
        <ul className="account-caps">
          {details.capabilities.map((cap) => (
            <li key={cap}><span aria-hidden="true">—</span> {cap}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
