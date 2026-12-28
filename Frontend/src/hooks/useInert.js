import { useLayoutEffect } from 'react';

export function useInert(ref, active) {
  useLayoutEffect(() => {
    const el = ref.current;
    if (el) el.inert = Boolean(active);
  }, [ref, active]);
}
