import { useCallback, useEffect, useRef, useState } from 'preact/hooks';

import { reducedMotion } from '@/lib/motion';

const REST = 50;
const DELAY_MS = 500;
const DURATION_MS = 900;

/**
 * Where a before/after slider's handle is, in percent. `sweep` moves it from
 * the far right back to the middle, revealing the after picture.
 */
export function useSweep() {
  const [position, setPosition] = useState(REST);
  const frame = useRef(0);

  const move = useCallback((to: number) => {
    cancelAnimationFrame(frame.current);
    setPosition(to);
  }, []);

  const sweep = useCallback(() => {
    if (reducedMotion()) {
      move(REST);

      return;
    }

    move(100);

    const start = performance.now() + DELAY_MS;

    const step = (now: number) => {
      const progress = Math.min(1, Math.max(0, (now - start) / DURATION_MS));

      setPosition(REST + (100 - REST) * (1 - progress) ** 3);

      if (progress < 1) {
        frame.current = requestAnimationFrame(step);
      }
    };

    frame.current = requestAnimationFrame(step);
  }, [move]);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  return { position, move, sweep };
}
