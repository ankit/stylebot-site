import { useCallback, useEffect, useRef, useState } from 'preact/hooks';

import { reducedMotion } from '@/lib/motion';

const BEFORE = 100;
const AFTER = 0;
const REST = 50;

type Step = { from: number; to: number; ms: number };

const AFTER_TO_REST: Array<Step> = [
  { from: AFTER, to: AFTER, ms: 600 },
  { from: AFTER, to: REST, ms: 700 },
];

const SWEEP: Array<Step> = [
  { from: BEFORE, to: BEFORE, ms: 500 },
  { from: BEFORE, to: AFTER, ms: 900 },
  ...AFTER_TO_REST,
];

const PEEK: Array<Step> = [
  { from: REST, to: AFTER, ms: 700 },
  ...AFTER_TO_REST,
];

const ease = (progress: number) => (1 - Math.cos(Math.PI * progress)) / 2;

function positionAt(steps: Array<Step>, elapsed: number) {
  let start = 0;

  for (const { from, to, ms } of steps) {
    if (elapsed < start + ms) {
      return from + (to - from) * ease((elapsed - start) / ms);
    }

    start += ms;
  }

  return REST;
}

const duration = (steps: Array<Step>) =>
  steps.reduce((total, { ms }) => total + ms, 0);

/**
 * Where a before/after slider's handle is, in percent. `sweep` shows all of the
 * before picture, then all of the after one, and rests in the middle. `peek`
 * goes from the middle to all of the after picture and back.
 */
export function useSweep() {
  const [position, setPosition] = useState(REST);
  const frame = useRef(0);

  const move = useCallback((to: number) => {
    cancelAnimationFrame(frame.current);
    setPosition(to);
  }, []);

  const play = useCallback(
    (steps: Array<Step>) => {
      if (reducedMotion()) {
        move(REST);

        return;
      }

      move(steps[0].from);

      let start = 0;
      const end = duration(steps);

      const step = (now: number) => {
        start ||= now;

        const elapsed = now - start;

        setPosition(positionAt(steps, elapsed));

        if (elapsed < end) {
          frame.current = requestAnimationFrame(step);
        }
      };

      frame.current = requestAnimationFrame(step);
    },
    [move],
  );

  const sweep = useCallback(() => play(SWEEP), [play]);
  const peek = useCallback(() => play(PEEK), [play]);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  return { position, move, sweep, peek };
}
