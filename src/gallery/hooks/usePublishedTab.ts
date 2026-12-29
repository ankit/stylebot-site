import { useState } from 'preact/hooks';

import { hasUnpublishedChanges } from '@/gallery/lib/bridge';

import { useClaimStyles } from './useClaimStyles';
import { useMyStyles } from './useMyStyles';
import { usePublishedStyles } from './usePublishedStyles';

/**
 * The signed-in account's styles, less those deleted here, with the published
 * status Stylebot has for each and whether any has unpublished changes.
 * `claimed` once Stylebot knows they're the account's.
 */
export function usePublishedTab(session: string | undefined) {
  const { data, error, loading, reload } = useMyStyles(session);
  const [deleted, setDeleted] = useState<Array<number>>([]);
  const styles = data?.filter((style) => !deleted.includes(style.id));
  const ids = data?.map((style) => style.id);
  const claimed = useClaimStyles(ids);
  let askAbout: Array<number> = [];

  if (ids && claimed) {
    askAbout = ids;
  }

  const published = usePublishedStyles(askAbout);
  const changed = (styles ?? []).some((style) =>
    hasUnpublishedChanges(style.version, published[style.id]),
  );

  const onDeleted = (id: number) => setDeleted((prev) => [...prev, id]);

  return {
    styles,
    error,
    loading,
    reload,
    published,
    changed,
    claimed,
    onDeleted,
  };
}
