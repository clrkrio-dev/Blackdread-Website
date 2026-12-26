import { useCallback, useEffect, useState } from 'react';

// Loads admin data with loading/error state and a manual reload trigger.
// `loader` is re-run whenever any value in `deps` changes.
export function useAdminFetch(loader, deps = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  const reload = useCallback(() => setReloadKey((k) => k + 1), []);

  useEffect(() => {
    let alive = true;
    // oxlint-disable-next-line react/set-state-in-effect -- intentional refetch loading state
    setLoading(true);
    loader()
      .then((result) => {
        if (alive) {
          setData(result);
          setError('');
        }
      })
      .catch((err) => {
        if (alive) setError(err.response?.data?.message || 'Could not load data. Try again.');
      })
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, reloadKey]);

  return { data, loading, error, reload };
}
