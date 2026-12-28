import { useEffect, useRef, useState } from 'preact/hooks';

import { ApiError, getStyle } from '@/gallery/lib/api';
import { type LatestStyle } from '@/gallery/lib/savedStyles';

/**
 * The latest version on the gallery of each of these styles, by id, or
 * `removed` for those it no longer has. There's no batch request, so each is
 * fetched on its own, once.
 */
export function useLatestStyles(styleIds: Array<number>) {
  const [latest, setLatest] = useState<Record<string, LatestStyle>>({});
  const asked = useRef(new Set<number>());
  const key = styleIds.join(',');

  useEffect(() => {
    const ids = styleIds.filter((id) => !asked.current.has(id));

    ids.forEach((id) => {
      asked.current.add(id);
      getStyle(String(id)).then(
        (style) => setLatest((prev) => ({ ...prev, [id]: style })),
        (error: unknown) => {
          if (error instanceof ApiError && error.status === 404) {
            setLatest((prev) => ({ ...prev, [id]: 'removed' }));
          }
        },
      );
    });
    // The ids' contents say when the list changed, not the array itself.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return latest;
}
