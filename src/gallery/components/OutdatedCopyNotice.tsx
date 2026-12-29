import { type Translate } from '@/i18n/t';

import './OutdatedCopyNotice.css';

type Props = { version: number; latest: number; t: Translate };

/**
 * Warns that an update was made from an older version than the style's latest,
 * whose changes it would replace.
 */
export default function OutdatedCopyNotice({ version, latest, t }: Props) {
  return (
    <p class="outdated-copy" role="alert">
      {
        // i18n: On the publish page, above the update's changes. "This" is your saved copy of the style.
        t(
          'This is based on version {version}, but the Gallery has version {latest}. Publishing it can undo what changed since, so check the changes first.',
          { version, latest },
        )
      }
    </p>
  );
}
