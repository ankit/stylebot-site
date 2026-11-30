import { useState } from 'preact/hooks';

/**
 * Asks Stylebot to publish a style or its changes to one, with `request`,
 * which resolves whether it will. Stays busy once it has, as Stylebot is
 * taking the tab to /publish.
 */
export function usePublishFromStylebot(request: () => Promise<boolean>) {
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  const publish = async () => {
    setBusy(true);
    setFailed(false);

    if (!(await request())) {
      setBusy(false);
      setFailed(true);
    }
  };

  return { publish, busy, failed };
}
