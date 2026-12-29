import { useEffect, useState } from 'preact/hooks';

import { claimStyles } from '@/gallery/lib/bridge';

/**
 * Claims these styles in Stylebot as the signed-in account's own, once they're
 * known. Whether it's done, so what Stylebot says about them is up to date.
 */
export function useClaimStyles(styleIds: Array<number> | undefined) {
  const [claimed, setClaimed] = useState<string>();
  const key = styleIds?.join(',');

  useEffect(() => {
    if (!styleIds) {
      return;
    }

    let current = true;

    claimStyles(styleIds).then(() => {
      if (current) {
        setClaimed(key);
      }
    });

    return () => {
      current = false;
    };
    // The ids' contents say when the list changed, not the array itself.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return key !== undefined && claimed === key;
}
