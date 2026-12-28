import Button from '@/components/Button';

import { type Translate } from '@/i18n/t';

import Dialog from './Dialog';
import VersionDiff from './VersionDiff';

type Props = {
  name: string;
  styleId: number;
  version: number;
  latestVersion: number;
  onClose: () => void;
  t: Translate;
};

/**
 * What the Gallery's latest version of an installed style changed since the
 * version installed.
 */
export default function InstalledChangesDialog({
  name,
  styleId,
  version,
  latestVersion,
  onClose,
  t,
}: Props) {
  return (
    <Dialog
      title={t('Changes to {name}', { name })}
      onClose={onClose}
      wide
      actions={
        <Button variant="outline" size="sm" onClick={onClose}>
          {t('Close')}
        </Button>
      }
    >
      <p>
        {
          // i18n: Above the CSS a newer version of a style you installed changed. Your own edits aren't shown.
          t(
            'What changed from version {version}, which you installed, to version {latest}. Your own edits aren’t shown.',
            { version, latest: latestVersion },
          )
        }
      </p>

      <VersionDiff
        styleId={styleId}
        version={latestVersion}
        previous={version}
        t={t}
      />
    </Dialog>
  );
}
