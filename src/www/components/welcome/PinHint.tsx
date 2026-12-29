import ExtensionsIcon from '@/components/icons/ExtensionsIcon';

import { type Translate } from '@/i18n/t';

import './PinHint.css';

/**
 * How to pin Stylebot, for when its icon isn't in the toolbar.
 */
export default function PinHint({ t }: { t: Translate }) {
  // i18n: {icon} is a picture of the browser's extensions button, a puzzle piece; "it" is Stylebot's icon
  const [before, after] = t('Don’t see it? Click {icon} and pin it.').split(
    '{icon}',
  );

  return (
    <span class="pin-hint">
      {before}
      <span class="pin-hint-icon" role="img" aria-label={t('Extensions')}>
        <ExtensionsIcon size={14} />
      </span>
      {after}
    </span>
  );
}
