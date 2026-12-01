import { useLatestStyles } from '@/gallery/hooks/useLatestStyles';
import { type MineTab, useMineTab } from '@/gallery/hooks/useMineTab';
import { usePageMeta } from '@/gallery/hooks/usePageMeta';
import { usePublishedTab } from '@/gallery/hooks/usePublishedTab';
import { useSavedStyles } from '@/gallery/hooks/useSavedStyles';
import { useSession } from '@/gallery/hooks/useSession';
import {
  groupBySite,
  installedState,
  installedStyles,
  sortInstalled,
  unpublishedStyles,
} from '@/gallery/lib/savedStyles';
import { pageTitle } from '@/gallery/lib/titles';

import { type Locale } from '@/i18n/locales';
import { type Catalog, translator } from '@/i18n/t';

import InstalledRow from './InstalledRow';
import MineTabs from './MineTabs';
import PublishedTab from './PublishedTab';
import SavedStyleList from './SavedStyleList';
import SavedStylesGate from './SavedStylesGate';
import UnpublishedSite from './UnpublishedSite';

import './MinePage.css';

/**
 * The styles published from the signed-in account, those saved in Stylebot
 * but not published, and those installed from the Gallery, a tab each.
 */
type Props = { locale: Locale; strings: Catalog };

export default function MinePage({ locale, strings }: Props) {
  const t = translator(strings);
  const session = useSession();
  const [tab, setTab] = useMineTab(session, locale);
  const mine = usePublishedTab(session?.session);
  const saved = useSavedStyles();
  const unpublished = unpublishedStyles(saved.styles);
  const installed = installedStyles(saved.styles);
  const latest = useLatestStyles(
    installed.map((style) => style.gallery.styleId),
  );
  const mustUpdate = installed.some(
    (style) =>
      installedState(style, latest[style.gallery.styleId]) === 'edited-update',
  );
  const title = t('Your styles');

  usePageMeta(pageTitle(t, title), { noindex: true });

  const counts: Partial<Record<MineTab, number>> = {};

  if (mine.styles) {
    counts.published = mine.styles.length;
  }

  if (saved.status === 'ready') {
    counts.unpublished = unpublished.length;
    counts.installed = installed.length;
  }

  return (
    <div class="mine-page">
      <h1 class="g-title mine-title">{title}</h1>

      {tab && (
        <MineTabs
          tab={tab}
          onChange={setTab}
          counts={counts}
          attention={{ published: mine.changed, installed: mustUpdate }}
          locale={locale}
          t={t}
        />
      )}

      {tab === 'published' && (
        <PublishedTab session={session} mine={mine} locale={locale} t={t} />
      )}

      {tab === 'unpublished' && (
        <SavedStylesGate status={saved.status} locale={locale} t={t}>
          <SavedStyleList
            count={unpublished.length}
            empty={t(
              'Styles you make with Stylebot that aren’t in the Gallery show up here.',
            )}
          >
            {groupBySite(unpublished).map(({ site, styles }) => (
              <UnpublishedSite
                key={site}
                site={site}
                styles={styles}
                locale={locale}
                t={t}
              />
            ))}
          </SavedStyleList>
        </SavedStylesGate>
      )}

      {tab === 'installed' && (
        <SavedStylesGate status={saved.status} locale={locale} t={t}>
          <SavedStyleList
            count={installed.length}
            empty={t('Styles you install from the Gallery show up here.')}
          >
            {sortInstalled(installed, latest).map((style) => (
              <InstalledRow
                key={`${style.url} ${style.profileId}`}
                style={style}
                latest={latest[style.gallery.styleId]}
                onUpdated={saved.reload}
                locale={locale}
                t={t}
              />
            ))}
          </SavedStyleList>
        </SavedStylesGate>
      )}
    </div>
  );
}
