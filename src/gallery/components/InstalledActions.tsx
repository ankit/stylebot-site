import { useState } from 'preact/hooks';

import { type useUpdateInstalled } from '@/gallery/hooks/useUpdateInstalled';
import { type InstalledState } from '@/gallery/lib/savedStyles';

import Button from '@/components/Button';

import { type Translate } from '@/i18n/t';

import DiscardEditsDialog from './DiscardEditsDialog';
import InstalledChangesDialog from './InstalledChangesDialog';

import './InstalledActions.css';

type Props = {
  state: InstalledState;
  name: string;
  styleId: number;
  version: number;
  latestVersion: number;
  // False for the account's own style, whose edits are its next version.
  canDiscard: boolean;
  updating: ReturnType<typeof useUpdateInstalled>;
  t: Translate;
};

/**
 * Update for an installed style with a newer version, or, when it was
 * edited, See changes and Update and lose my edits, which asks first.
 */
export default function InstalledActions({
  state,
  name,
  styleId,
  version,
  latestVersion,
  canDiscard,
  updating,
  t,
}: Props) {
  const [dialog, setDialog] = useState<'changes' | 'discard' | null>(null);
  const { update, busy, failed } = updating;

  let updateLabel = t('Update');

  if (busy) {
    updateLabel = t('Updating…');
  }

  return (
    <>
      {state === 'update' && (
        <Button size="sm" onClick={() => update(false)} disabled={busy}>
          {updateLabel}
        </Button>
      )}

      {state === 'edited-update' && (
        <div class="installed-actions">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setDialog('changes')}
          >
            {
              // i18n: Shows what a newer version of a style you installed changed.
              t('See changes')
            }
          </Button>

          {canDiscard && (
            <Button
              variant="danger-outline"
              size="sm"
              onClick={() => setDialog('discard')}
            >
              {t('Update and lose my edits')}
            </Button>
          )}
        </div>
      )}

      {failed && dialog === null && (
        <p class="installed-error" role="alert">
          {t('Couldn’t update. Try again.')}
        </p>
      )}

      {dialog === 'changes' && (
        <InstalledChangesDialog
          name={name}
          styleId={styleId}
          version={version}
          latestVersion={latestVersion}
          onClose={() => setDialog(null)}
          t={t}
        />
      )}

      {dialog === 'discard' && canDiscard && (
        <DiscardEditsDialog
          name={name}
          latestVersion={latestVersion}
          updating={updating}
          onClose={() => setDialog(null)}
          t={t}
        />
      )}
    </>
  );
}
