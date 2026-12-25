import { useLayoutEffect } from 'react';

// Sets the DOM `inert` property directly, which works the same in every React version.
// A layout effect is used so `inert` is cleared before focus is handed back to a button.
export function useInert(ref, active) {
  useLayoutEffect(() => {
    const el = ref.current;
    if (el) el.inert = Boolean(active);
  }, [ref, active]);
}
