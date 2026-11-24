import { useEffect, useRef } from 'react';

/**
 * Runs `callback` a few seconds after the page has finished loading (default 3.5 s).
 * Used for refreshing data the server already rendered, so those duplicate API calls
 * do not compete with the first paint. Pass `enabled = false` to skip it.
 */
export function useAfterPageLoad(callback: () => void, enabled = true, delayMs = 3500) {
  const ref = useRef(callback);
  ref.current = callback;

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return;

    let timer: ReturnType<typeof setTimeout> | undefined;
    const schedule = () => {
      timer = setTimeout(() => ref.current(), delayMs);
    };

    if (document.readyState === 'complete') {
      schedule();
    } else {
      window.addEventListener('load', schedule, { once: true });
    }

    return () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener('load', schedule);
    };
  }, [enabled, delayMs]);
}
