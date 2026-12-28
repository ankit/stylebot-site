import { usePageMeta } from '@/gallery/hooks/usePageMeta';
import { usePublishedTab } from '@/gallery/hooks/usePublishedTab';
import { useSession } from '@/gallery/hooks/useSession';
import { isStylebotOutdated } from '@/gallery/lib/bridge';
import { pageTitle } from '@/gallery/lib/titles';

import { type Locale } from '@/i18n/locales';
import { type Catalog, translator } from '@/i18n/t';

import MineTabbed from './MineTabbed';
import PublishedTab from './PublishedTab';

import './MinePage.css';

type Props = { locale: Locale; strings: Catalog };

/**
 * Your styles: its tabs, or, with a Stylebot that can't list its saved
 * styles, only those published from the signed-in account.
 */
export default function MinePage({ locale, strings }: Props) {
  const t = translator(strings);
  const session = useSession();
  const mine = usePublishedTab(session?.session);
  const outdated = isStylebotOutdated();
  const title = t('Your styles');

  usePageMeta(pageTitle(t, title), { noindex: true });

  return (
    <div class="mine-page">
      <h1 class="g-title mine-title">{title}</h1>

      {outdated && (
        <PublishedTab session={session} mine={mine} locale={locale} t={t} />
      )}

      {!outdated && (
        <MineTabbed session={session} mine={mine} locale={locale} t={t} />
      )}
    </div>
  );
}
