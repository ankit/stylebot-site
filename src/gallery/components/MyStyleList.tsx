import { type OwnStyle } from '@/gallery/lib/api';
import {
  hasUnpublishedChanges,
  isStylebotOutdated,
  type PublishedStatus,
} from '@/gallery/lib/bridge';
import { authorHref, mineHref } from '@/gallery/lib/paths';

import { type Locale } from '@/i18n/locales';
import { type Translate } from '@/i18n/t';

import LoadError from './LoadError';
import MyStyleRow from './MyStyleRow';
import MyStyleRowSkeleton from './MyStyleRowSkeleton';

import './MyStyleList.css';

type Props = {
  session: string;
  username: string;
  styles: Array<OwnStyle> | undefined;
  error: unknown;
  loading: boolean;
  onRetry: () => void;
  published: Record<string, PublishedStatus>;
  onDeleted: (id: number) => void;
  locale: Locale;
  t: Translate;
};

/**
 * Where a style sorts in the list: those with unpublished changes first, then
 * those in the Gallery, then those hidden after reports.
 */
function sortRank(style: OwnStyle, published: Record<string, PublishedStatus>) {
  if (hasUnpublishedChanges(style.version, published[style.id])) {
    return 0;
  }

  if (style.status === 'live') {
    return 1;
  }

  return 2;
}

/**
 * The account's styles as a table, sorted by sortRank, with how to publish more.
 */
export default function MyStyleList({
  session,
  username,
  styles,
  error,
  loading,
  onRetry,
  published,
  onDeleted,
  locale,
  t,
}: Props) {
  if (error) {
    return (
      <LoadError
        message={t('Couldn’t load your styles.')}
        onRetry={onRetry}
        t={t}
      />
    );
  }

  const sortedStyles = [...(styles ?? [])].sort(
    (a, b) => sortRank(a, published) - sortRank(b, published),
  );
  // i18n: "Not published" is the Your styles tab's name; "Publish to Gallery" is the menu item's name in the extension.
  let note = t(
    'To publish a style, choose Publish next to it on <a href="{unpublished}">Not published</a>, or <strong>Publish to Gallery</strong> in Stylebot.',
    { unpublished: mineHref(locale, 'unpublished') },
  );

  if (isStylebotOutdated()) {
    // i18n: "Publish to Gallery" is the menu item's name in the extension.
    note = t(
      'To publish a style, open Stylebot on the site you styled and choose <strong>Publish to Gallery</strong>.',
    );
  }

  const hasLiveStyle = styles?.some((style) => style.status === 'live');

  return (
    <section class="my-style-section">
      {hasLiveStyle && (
        <a class="my-style-page-link" href={authorHref(locale, username)}>
          {
            // i18n: Links to the public page listing your styles.
            t('View your page')
          }
        </a>
      )}

      <div class="my-style-list">
        <ul aria-busy={loading}>
          <li class="my-style-head" aria-hidden="true">
            <span class="my-style-head-style">
              {
                // i18n: Column heading over your styles' names on Your styles.
                t('Style')
              }
            </span>

            <span>
              {
                // i18n: Column heading over where each of your styles stands in the Gallery.
                t('Gallery')
              }
            </span>
          </li>

          {loading && <MyStyleRowSkeleton count={3} />}

          {sortedStyles.map((style) => (
            <MyStyleRow
              key={style.id}
              style={style}
              published={published[style.id]}
              session={session}
              onDeleted={() => onDeleted(style.id)}
              locale={locale}
              t={t}
            />
          ))}
        </ul>

        {!loading && styles?.length === 0 && (
          <p class="my-style-empty">
            {t('You haven’t published any styles yet.')}
          </p>
        )}

        <p
          class="my-style-note"
          dangerouslySetInnerHTML={{
            __html: note,
          }}
        />
      </div>
    </section>
  );
}
