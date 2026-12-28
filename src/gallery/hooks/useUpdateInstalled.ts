import { useState } from 'preact/hooks';

import { updateInstalled } from '@/gallery/lib/bridge';

/**
 * Asks Stylebot to update an installed style to its latest version, and
 * calls `onUpdated` once it has. Resolves whether it did.
 */
export function useUpdateInstalled(styleId: number, onUpdated: () => void) {
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  const update = async (discardEdits: boolean) => {
    setBusy(true);
    setFailed(false);

    const ok = await updateInstalled(styleId, discardEdits);

    setBusy(false);
    setFailed(!ok);

    if (ok) {
      onUpdated();
    }

    return ok;
  };

  return { update, busy, failed };
}
