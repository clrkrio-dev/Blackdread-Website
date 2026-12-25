import { useEffect } from 'react';

// Stops the page behind the bag from scrolling while the bag is open.
export function useScrollLock(active) {
  useEffect(() => {
    document.documentElement.classList.toggle('lock', active);
    return () => document.documentElement.classList.remove('lock');
  }, [active]);
}
