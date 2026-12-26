import { useEffect, useState } from 'react';
import { AdminFeedback, AdminGrid, StatusBadge, TableToggle } from './AdminData';

// Shared settings view for Admin and Owner: editable store settings plus
// live system status (API health when provided, users by role, DB counts).
// `status` is the /api/{admin|owner}/settings payload; `onSave(key, value)`
// persists a setting via the matching role endpoint.
export default function SettingsContent({ status, loading, error, health = null, healthLoading = false, onSave }) {
  const [drafts, setDrafts] = useState({});
  const [expanded, setExpanded] = useState(false);
  const [savingKey, setSavingKey] = useState(null);
  const [message, setMessage] = useState('');
  const [saveError, setSaveError] = useState('');

  useEffect(() => {
    if (status?.settings) {
      // oxlint-disable-next-line react/set-state-in-effect -- sync editable drafts from fetched settings
      setDrafts(Object.fromEntries(status.settings.map((s) => [s.key, s.value])));
    }
  }, [status]);

  const save = async (key) => {
    setSavingKey(key);
    setSaveError('');
    setMessage('');
    try {
      await onSave(key, drafts[key] ?? '');
      setMessage(`Saved ${key}.`);
    } catch (err) {
      setSaveError(err.response?.data?.message || 'Could not save the setting.');
    } finally {
      setSavingKey(null);
    }
  };

  const counts = status?.counts || {};
  const countRows = [
    { label: 'Products', value: counts.products ?? 0 },
    { label: 'Variants', value: counts.variants ?? 0 },
    { label: 'Orders', value: counts.orders ?? 0 },
    { label: 'Payments', value: counts.payments ?? 0 },
  ];

  return (
    <>
      <AdminFeedback loading={loading} error={error} empty={!loading && !status && !error} emptyText="No system data yet." />
      {message && <p className="mono admin-note admin-msg" role="status">{message}</p>}
      {saveError && <p className="mono admin-note admin-note-error admin-msg" role="alert">{saveError}</p>}

      <div className="admin-panel">
        <h2 className="admin-panel-title">Store settings</h2>
        {status?.settings?.length ? (
          <div className="admin-table-wrap" style={{ border: 0, marginBottom: 0 }}>
            <table className="admin-table">
              <thead><tr><th>Setting</th><th>Value</th><th></th></tr></thead>
              <tbody>
                {status.settings.map((s) => (
                  <tr key={s.key}>
                    <td>{s.key}<span className="mono admin-cell-sub">{s.isDefault ? 'default' : 'customized'}</span></td>
                    <td>
                      <input
                        className="admin-input admin-input-sm"
                        style={{ width: 'min(320px, 100%)' }}
                        value={drafts[s.key] ?? s.value}
                        onChange={(e) => setDrafts((d) => ({ ...d, [s.key]: e.target.value }))}
                        aria-label={`Value for ${s.key}`}
                      />
                    </td>
                    <td>
                      <button
                        type="button"
                        className="admin-btn admin-btn-ghost admin-btn-sm"
                        disabled={savingKey === s.key || (drafts[s.key] ?? s.value) === s.value}
                        onClick={() => save(s.key)}
                      >
                        {savingKey === s.key ? 'Saving…' : 'Save'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="admin-panel-text">No settings available.</p>
        )}
      </div>

      <AdminGrid>
        <div className="admin-panel">
          <h2 className="admin-panel-title">API status</h2>
          <ul className="admin-list">
            <li><span>Server</span><StatusBadge tone={health?.success ? 'good' : undefined}>{healthLoading ? 'Checking…' : health ? (health.success ? 'Running' : 'Unavailable') : status ? 'Running' : '—'}</StatusBadge></li>
            <li><span>Environment</span><span className="mono">{health?.environment || status?.environment || '—'}</span></li>
            <li><span>Message</span><span className="mono">{health?.message || 'BLACKDREAD API is running.'}</span></li>
          </ul>
        </div>

        <div className="admin-panel">
          <h2 className="admin-panel-title">Users by role</h2>
          {status?.usersByRole?.length ? (
            <ul className="admin-list">
              {status.usersByRole.map((u) => (
                <li key={u.role}><span>{u.role}</span><StatusBadge>{u.count}</StatusBadge></li>
              ))}
            </ul>
          ) : <p className="admin-panel-text">No users yet.</p>}
        </div>
      </AdminGrid>

      <div className="admin-panel">
        <h2 className="admin-panel-title">Database counts</h2>
        {status ? (
          <>
            <div className="admin-table-wrap" style={{ border: 0, marginBottom: 0 }}>
              <table className="admin-table">
                <thead><tr><th>Table</th><th>Records</th></tr></thead>
                <tbody>
                  {(expanded ? countRows : countRows.slice(0, 3)).map((row) => (
                    <tr key={row.label}><td>{row.label}</td><td>{row.value}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <TableToggle expanded={expanded} onToggle={() => setExpanded((v) => !v)} total={countRows.length} preview={3} />
          </>
        ) : <p className="admin-panel-text">No database counts available.</p>}
      </div>
    </>
  );
}
