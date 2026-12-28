import { fullNumber } from '@/gallery/lib/format';

import { type Locale } from '@/i18n/locales';
import { type Translate } from '@/i18n/t';

import './MineTabLabel.css';

type Props = {
  text: string;
  // Left out while it's unknown or 0.
  count?: number;
  attention?: boolean;
  locale: Locale;
  t: Translate;
};

/**
 * A Your styles tab's name, how many styles it has, and a dot when one of
 * them needs attention.
 */
export default function MineTabLabel({
  text,
  count,
  attention = false,
  locale,
  t,
}: Props) {
  return (
    <span class="mine-tab-label">
      {text}

      {count !== undefined && count > 0 && (
        <span class="mine-tab-count">{fullNumber(locale, count)}</span>
      )}

      {attention && (
        <span
          class="mine-tab-dot"
          role="img"
          aria-label={
            // i18n: Read out after a Your styles tab with a style that needs you to act on it.
            t('Needs attention')
          }
        />
      )}
    </span>
  );
}
