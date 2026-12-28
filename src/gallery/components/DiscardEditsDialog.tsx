import { type useUpdateInstalled } from '@/gallery/hooks/useUpdateInstalled';

import Button from '@/components/Button';

import { type Translate } from '@/i18n/t';

import Dialog from './Dialog';

type Props = {
  name: string;
  latestVersion: number;
  updating: ReturnType<typeof useUpdateInstalled>;
  onClose: () => void;
  t: Translate;
};

/**
 * Asks before updating an installed style the user edited, which replaces
 * their edits, and updates it.
 */
export default function DiscardEditsDialog({
  name,
  latestVersion,
  updating,
  onClose,
  t,
}: Props) {
  const { update, busy, failed } = updating;

  const confirm = async () => {
    if (await update(true)) {
      onClose();
    }
  };

  let confirmLabel = t('Update and lose my edits');

  if (busy) {
    confirmLabel = t('Updating…');
  }

  return (
    <Dialog
      title={t('Update {name}?', { name })}
      onClose={onClose}
      actions={
        <>
          <Button variant="outline" size="sm" onClick={onClose}>
            {t('Cancel')}
          </Button>

          <Button variant="danger" size="sm" onClick={confirm} disabled={busy}>
            {confirmLabel}
          </Button>
        </>
      }
    >
      <p>
        {t(
          'Version {version} replaces the style’s CSS, and the changes you made to it in Stylebot are lost. This can’t be undone.',
          { version: latestVersion },
        )}
      </p>

      {failed && (
        <p class="dialog-error" role="alert">
          {t('Couldn’t update. Try again.')}
        </p>
      )}
    </Dialog>
  );
}
