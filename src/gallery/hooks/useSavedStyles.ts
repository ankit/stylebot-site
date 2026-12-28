import { useEffect, useState } from 'preact/hooks';

import {
  getSavedStyles,
  hasStylebot,
  type SavedStyle,
} from '@/gallery/lib/bridge';

/**
 * Whether Stylebot listed its saved styles: `missing` without Stylebot, and
 * `failed` when it didn't answer.
 */
export type SavedStylesStatus = 'checking' | 'missing' | 'failed' | 'ready';

/**
 * The profiles saved in Stylebot that could go on the gallery, asked for
 * again whenever the page comes back into view, as they may have changed in
 * another tab. Those already listed stay when it doesn't answer again.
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
      setStatus((prev) => {
        if (prev === 'ready') {
          return prev;
        }

        return 'failed';
      });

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
