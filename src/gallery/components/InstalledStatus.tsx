import { type InstalledState } from '@/gallery/lib/savedStyles';

import { type Translate } from '@/i18n/t';

import './InstalledStatus.css';

type Props = {
  state: InstalledState;
  version: number;
  latestVersion: number;
  edited: boolean;
  t: Translate;
};

/**
 * Where a style installed from the Gallery stands, and whether it was edited
 * since.
 */
export default function InstalledStatus({
  state,
  version,
  latestVersion,
  edited,
  t,
}: Props) {
  const hasUpdate = state === 'update' || state === 'edited-update';

  return (
    <>
      {state === 'checking' && (
        <span>
          {
            // i18n: The version of a style you installed from the Gallery.
            t('Version {version}', { version })
          }
        </span>
      )}

      {state === 'current' && (
        <span>
          {
            // i18n: A style you installed is at the Gallery's latest version.
            t('Up to date')
          }
        </span>
      )}

      {hasUpdate && (
        <span class="installed-status-update">
          {t('Version {version} available', { version: latestVersion })}
        </span>
      )}

      {state === 'removed' && (
        <span class="installed-status-badge">
          {
            // i18n: A style you installed that its author deleted or the Gallery took down.
            t('Removed from the Gallery')
          }
        </span>
      )}

      {edited && state !== 'removed' && (
        <span class="installed-status-badge">
          {
            // i18n: A badge on a style you installed and then changed in Stylebot.
            t('Edited')
          }
        </span>
      )}
    </>
  );
}
