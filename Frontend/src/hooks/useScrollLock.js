import { useEffect } from 'react';

export function useScrollLock(active) {
  useEffect(() => {
    document.documentElement.classList.toggle('lock', active);
    return () => document.documentElement.classList.remove('lock');
  }, [active]);
}
