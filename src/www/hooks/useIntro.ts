import { type RefObject } from 'preact';
import { useCallback, useEffect, useRef } from 'preact/hooks';

import { reducedMotion } from '@/lib/motion';

const DELAY_MS = 1000;
const VISIBLE = 0.6;

/**
 * Calls `play` once, a moment after the page loads, when the element `ref` is on
 * is mostly in view with its pictures loaded. `skip` stops it from playing.
 */
export function useIntro(ref: RefObject<HTMLElement>, play: () => void) {
  const done = useRef(false);

  const skip = useCallback(() => {
    done.current = true;
  }, []);

  useEffect(() => {
    if (reducedMotion()) {
      return;
    }

    const observer = new IntersectionObserver(
      ([{ intersectionRatio }]) => {
        if (intersectionRatio < VISIBLE) {
          return;
        }

        observer.disconnect();

        if (!done.current) {
          done.current = true;
          play();
        }
      },
      { threshold: VISIBLE },
    );

    const timer = setTimeout(async () => {
      const images = ref.current!.querySelectorAll<HTMLImageElement>(
        '.example-pictures:not([hidden]) img',
      );

      try {
        await Promise.all(Array.from(images, (image) => image.decode()));
      } catch {
        return;
      }

      if (!done.current && ref.current) {
        observer.observe(ref.current);
      }
    }, DELAY_MS);

    return () => {
      skip();
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [ref, play, skip]);

  return skip;
}
