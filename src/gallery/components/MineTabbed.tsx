import { useEffect } from 'preact/hooks';

import { useLatestStyles } from '@/gallery/hooks/useLatestStyles';
import { type MineTab, useMineTab } from '@/gallery/hooks/useMineTab';
import { type usePublishedTab } from '@/gallery/hooks/usePublishedTab';
import { useSavedStyles } from '@/gallery/hooks/useSavedStyles';
import { type Session } from '@/gallery/lib/api';
import {
  installedState,
  type InstalledStyle,
  installedStyles,
  sortInstalled,
  unpublishedStyles,
} from '@/gallery/lib/savedStyles';

import { type Locale } from '@/i18n/locales';
import { type Translate } from '@/i18n/t';

import InstalledRow from './InstalledRow';
import MineTabs from './MineTabs';
import PublishedTab from './PublishedTab';
import SavedStyleList from './SavedStyleList';
import SavedStylesGate from './SavedStylesGate';
import UnpublishedRow from './UnpublishedRow';

type Props = {
  session: Session | null | undefined;
  mine: ReturnType<typeof usePublishedTab>;
  locale: Locale;
  t: Translate;
};

/**
 * The styles published from the signed-in account, those saved in Stylebot
 * but not published, and those installed from the Gallery, a tab each.
 */
export default function MineTabbed({ session, mine, locale, t }: Props) {
  const [tab, setTab] = useMineTab(session, locale);
  const saved = useSavedStyles();
  const unpublished = unpublishedStyles(saved.styles);
  const installed = installedStyles(saved.styles);
  const latest = useLatestStyles(
    installed.map((style) => style.gallery.styleId),
  );
  const { claimed } = mine;
  const ownKnown = session === null || mine.styles !== undefined;

  // The account's own styles are never offered to be overwritten.
  const canDiscard = ({ gallery }: InstalledStyle) =>
    ownKnown && !mine.styles?.some((style) => style.id === gallery.styleId);

  const mustUpdate = installed.some(
    (style) =>
      canDiscard(style) &&
      installedState(style, latest[style.gallery.styleId]) === 'edited-update',
  );
  const counts: Partial<Record<MineTab, number>> = {};

  if (mine.styles) {
    counts.published = mine.styles.length;
  }

  if (saved.status === 'ready') {
    counts.unpublished = unpublished.length;
    counts.installed = installed.length;
  }

  useEffect(() => {
    if (claimed) {
      void saved.reload();
    }
    // Claiming moves styles out of Installed, so only that asks again.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [claimed]);

  return (
    <>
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
        <SavedStylesGate
          status={saved.status}
          onRetry={saved.reload}
          locale={locale}
          t={t}
        >
          <SavedStyleList
            count={unpublished.length}
            empty={t(
              'Styles you make with Stylebot that aren’t in the Gallery show up here.',
            )}
          >
            {unpublished.map((style) => (
              <UnpublishedRow
                key={`${style.url} ${style.profileId}`}
                style={style}
                t={t}
              />
            ))}
          </SavedStyleList>
        </SavedStylesGate>
      )}

      {tab === 'installed' && (
        <SavedStylesGate
          status={saved.status}
          onRetry={saved.reload}
          locale={locale}
          t={t}
        >
          <SavedStyleList
            count={installed.length}
            empty={t('Styles you install from the Gallery show up here.')}
          >
            {sortInstalled(installed, latest).map((style) => (
              <InstalledRow
                key={`${style.url} ${style.profileId}`}
                style={style}
                latest={latest[style.gallery.styleId]}
                canDiscard={canDiscard(style)}
                onUpdated={saved.reload}
                locale={locale}
                t={t}
              />
            ))}
          </SavedStyleList>
        </SavedStylesGate>
      )}
    </>
  );
}
