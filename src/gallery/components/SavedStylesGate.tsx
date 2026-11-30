import { type ComponentChildren } from 'preact';

import { type SavedStylesStatus } from '@/gallery/hooks/useSavedStyles';

import { type Locale } from '@/i18n/locales';
import { type Translate } from '@/i18n/t';

import GetStylebotCard from './GetStylebotCard';

import './SavedStylesGate.css';

type Props = {
  status: SavedStylesStatus;
  locale: Locale;
  t: Translate;
  children: ComponentChildren;
};

/**
 * A tab listing the styles saved in Stylebot, once Stylebot has listed them,
 * or how to get Stylebot, or a release of it that can.
 */
export default function SavedStylesGate({
  status,
  locale,
  t,
  children,
}: Props) {
  if (status === 'checking') {
    return null;
  }

  if (status === 'missing') {
    return (
      <div class="saved-styles-gate">
        <GetStylebotCard
          message={t(
            'Get Stylebot to see the styles you’ve made and installed here.',
          )}
          locale={locale}
          t={t}
        />
      </div>
    );
  }

  if (status === 'outdated') {
    return (
      <div class="g-note">
        {
          // i18n: Shown on Your styles when the installed Stylebot is a release that can't list its styles to the Gallery.
          t('Update Stylebot to see the styles you’ve made and installed here.')
        }
      </div>
    );
  }

  return <>{children}</>;
}
