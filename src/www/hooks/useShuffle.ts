import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'preact/hooks';

import {
  dealCards,
  firstStyles,
  gatherCards,
  pickNext,
  preloadCovers,
} from '@/www/lib/shuffle';
import { type WelcomeStyle } from '@/www/lib/welcome';

import { reducedMotion } from '@/lib/motion';

// How long gathered cards wait for the next ones' screenshots.
const COVERS_TIMEOUT_MS = 1000;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const isOnScreen = (element: HTMLElement) => {
  const { top, bottom } = element.getBoundingClientRect();

  return top < innerHeight && bottom > 0;
};

/**
 * The styles to show: the most installed, a picked site's, or a random set dealt
 * by `shuffle`, which animates the cards in the element `gridRef` is on. With
 * `random`, it starts with a random set too.
 */
export function useShuffle(styles: Array<WelcomeStyle>, random = false) {
  const [site, setSite] = useState<string | null>(null);
  const [dealt, setDealt] = useState(() => firstStyles(styles));
  const gridRef = useRef<HTMLDivElement>(null);
  const gathering = useRef(false);
  const dealing = useRef(false);
  const covers = useRef<Promise<unknown>>();

  const shown = useMemo(() => {
    if (site) {
      return styles.filter((style) => style.site === site);
    }

    return dealt;
  }, [styles, site, dealt]);

  // Picked ahead of the press, to load their screenshots.
  const next = useMemo(() => pickNext(styles, shown), [styles, shown]);

  // The server can't pick at random, so its cards are swapped before they're
  // scrolled to.
  useEffect(() => {
    if (random && gridRef.current && !isOnScreen(gridRef.current)) {
      setDealt(pickNext(styles, []));
    }
  }, [styles, random]);

  useEffect(() => {
    if (!gridRef.current) {
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        covers.current = preloadCovers(next);
        observer.disconnect();
      }
    });

    observer.observe(gridRef.current);

    return () => observer.disconnect();
  }, [next]);

  useLayoutEffect(() => {
    if (dealing.current && gridRef.current) {
      dealing.current = false;
      dealCards(gridRef.current);
    }
  }, [dealt]);

  const toggleSite = (picked: string) => {
    if (gathering.current) {
      return;
    }

    if (picked === site) {
      setSite(null);
    } else {
      setSite(picked);
    }
  };

  const shuffle = async () => {
    if (gathering.current) {
      return;
    }

    if (gridRef.current && !reducedMotion()) {
      gathering.current = true;

      await Promise.all([
        gatherCards(gridRef.current),
        Promise.race([covers.current, wait(COVERS_TIMEOUT_MS)]),
      ]);

      gathering.current = false;
      dealing.current = true;
    }

    gridRef.current?.scrollTo({ left: 0 });
    setSite(null);
    setDealt(next);
  };

  return { site, shown, gridRef, toggleSite, shuffle };
}
