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

/**
 * The styles to show: the most installed, a picked site's, or a random set dealt
 * by `shuffle`, which animates the cards in the element `gridRef` is on.
 */
export function useShuffle(styles: Array<WelcomeStyle>) {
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

  useEffect(() => {
    covers.current = preloadCovers(next);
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

    setSite(null);
    setDealt(next);
  };

  return { site, shown, gridRef, toggleSite, shuffle };
}
