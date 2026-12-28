import { useCallback, useEffect, useState } from 'react';

export function useAdminFetch(loader, deps = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  const reload = useCallback(() => setReloadKey((k) => k + 1), []);

  useEffect(() => {
    let alive = true;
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
  }, [...deps, reloadKey]);

  return { data, loading, error, reload };
}
