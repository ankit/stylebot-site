import { type ComponentChildren } from 'preact';

import { type SavedStylesStatus } from '@/gallery/hooks/useSavedStyles';

import { type Locale } from '@/i18n/locales';
import { type Translate } from '@/i18n/t';

import GetStylebotCard from './GetStylebotCard';
import LoadError from './LoadError';

import './SavedStylesGate.css';

type Props = {
  status: SavedStylesStatus;
  onRetry: () => void;
  locale: Locale;
  t: Translate;
  children: ComponentChildren;
};

/**
 * A tab listing the styles saved in Stylebot, once Stylebot has listed them,
 * or how to get Stylebot, or that it didn't answer, with a retry.
 */
export default function SavedStylesGate({
  status,
  onRetry,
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

  if (status === 'failed') {
    return (
      <LoadError
        message={t('Couldn’t load your styles.')}
        onRetry={onRetry}
        t={t}
      />
    );
  }

  return <>{children}</>;
}
