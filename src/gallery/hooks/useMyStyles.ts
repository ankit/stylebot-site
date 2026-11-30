import { listMyStyles } from '@/gallery/lib/api';
import { onAuthError } from '@/gallery/lib/auth';

import { useRequest } from './useRequest';

/**
 * The signed-in account's styles, live and hidden, most recently updated
 * first. Undefined while signed out.
 */
export function useMyStyles(session: string | undefined) {
  return useRequest(async () => {
    if (!session) {
      return undefined;
    }

    return listMyStyles(session)
      .then((r) => r.styles)
      .catch(onAuthError);
  }, [session]);
}
