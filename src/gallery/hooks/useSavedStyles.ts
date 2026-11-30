import { useEffect, useState } from 'preact/hooks';

import {
  getSavedStyles,
  hasStylebot,
  type SavedStyle,
} from '@/gallery/lib/bridge';

/**
 * Whether Stylebot listed its saved styles: `missing` without Stylebot, and
 * `outdated` when it's a release that can't list them.
 */
export type SavedStylesStatus = 'checking' | 'missing' | 'outdated' | 'ready';

/**
 * The profiles saved in Stylebot that could go on the gallery, asked for
 * again whenever the page comes back into view, as they may have changed in
 * another tab.
 */
export function useSavedStyles() {
  const [status, setStatus] = useState<SavedStylesStatus>('checking');
  const [styles, setStyles] = useState<Array<SavedStyle>>([]);

  const reload = async () => {
    if (!hasStylebot()) {
      setStatus('missing');

      return;
    }

    const found = await getSavedStyles();

    if (found === null) {
      setStatus('outdated');

      return;
    }

    setStyles(found);
    setStatus('ready');
  };

  useEffect(() => {
    const onVisible = () => {
      if (document.visibilityState === 'visible') {
        void reload();
      }
    };

    void reload();
    document.addEventListener('visibilitychange', onVisible);

    return () => document.removeEventListener('visibilitychange', onVisible);
  }, []);

  return { status, styles, reload };
}
