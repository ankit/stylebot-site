import { useLayoutEffect, useRef, useState } from 'preact/hooks';

import { loadPictures, tossIn, tossOut } from '@/www/lib/toss';

import { reducedMotion } from '@/lib/motion';

/**
 * The example BeforeAfter.astro's script picked before this rendered. None on
 * the server.
 */
function pickedExample() {
  if (typeof document === 'undefined') {
    return -1;
  }

  return Number(document.documentElement.dataset.example ?? 0);
}

/**
 * Which of `count` examples shows in the element `ref` is on. `next` tosses it
 * out for the one after and calls `onShown`.
 */
export function useExample(count: number, onShown: () => void) {
  const [shown, setShown] = useState(pickedExample);
  const ref = useRef<HTMLDivElement>(null);
  const tossing = useRef<Animation | null>(null);
  const busy = useRef(false);
  const following = (shown + 1) % count;

  const preload = () =>
    loadPictures(
      Array.from(
        ref.current!.querySelectorAll<HTMLImageElement>(
          `[data-example-pictures="${following}"] img`,
        ),
      ),
    );

  useLayoutEffect(() => {
    if (tossing.current && ref.current) {
      tossing.current.cancel();
      tossing.current = null;
      tossIn(ref.current);
    }
  }, [shown]);

  const next = async () => {
    if (busy.current || !ref.current) {
      return;
    }

    busy.current = true;

    const loaded = preload();

    if (!reducedMotion()) {
      tossing.current = tossOut(ref.current);
      await tossing.current.finished.catch(() => {});
    }

    await loaded;
    busy.current = false;
    setShown(following);
    onShown();
  };

  return { ref, shown, next, preload };
}
