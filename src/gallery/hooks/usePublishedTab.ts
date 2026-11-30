import { useState } from 'preact/hooks';

import { hasUnpublishedChanges } from '@/gallery/lib/bridge';

import { useMyStyles } from './useMyStyles';
import { usePublishedStyles } from './usePublishedStyles';

/**
 * The signed-in account's styles, less those deleted here, with the published
 * status Stylebot has for each and whether any has unpublished changes.
 */
export function usePublishedTab(session: string | undefined) {
  const { data, error, loading, reload } = useMyStyles(session);
  const [deleted, setDeleted] = useState<Array<number>>([]);
  const styles = data?.filter((style) => !deleted.includes(style.id));
  const published = usePublishedStyles((data ?? []).map((style) => style.id));
  const changed = (styles ?? []).some((style) =>
    hasUnpublishedChanges(style.version, published[style.id]),
  );

  const onDeleted = (id: number) => setDeleted((prev) => [...prev, id]);

  return { styles, error, loading, reload, published, changed, onDeleted };
}
