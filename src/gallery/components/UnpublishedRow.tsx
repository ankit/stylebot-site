import { usePublishFromStylebot } from '@/gallery/hooks/usePublishFromStylebot';
import { publishProfile, type SavedStyle } from '@/gallery/lib/bridge';
import { timeAgo } from '@/gallery/lib/format';
import { siteOf } from '@/gallery/lib/savedStyles';

import Button from '@/components/Button';

import { type Locale } from '@/i18n/locales';
import { type Translate } from '@/i18n/t';

import SavedStyleRow from './SavedStyleRow';

import './UnpublishedRow.css';

type Props = { style: SavedStyle; locale: Locale; t: Translate };

/**
 * A style saved in Stylebot that isn't in the Gallery, by its profile's name
 * or else its site, with its url, when it last changed, and Publish.
 */
export default function UnpublishedRow({ style, locale, t }: Props) {
  const site = siteOf(style.url);
  const name = style.profileName || site;
  const { publish, busy, failed } = usePublishFromStylebot(() =>
    publishProfile(style.url, style.profileId),
  );

  return (
    <SavedStyleRow
      site={site}
      name={name}
      meta={
        <>
          {style.url !== name && (
            <>
              <span>{style.url}</span>

              <span aria-hidden="true">·</span>
            </>
          )}

          <span>
            {
              // i18n: When a style saved in Stylebot last changed, as in "Changed 3 days ago".
              t('Changed {time}', {
                time: timeAgo(locale, Date.parse(style.modifiedTime)),
              })
            }
          </span>
        </>
      }
    >
      <Button variant="outline" size="sm" onClick={publish} disabled={busy}>
        {
          // i18n: Opens a style saved in Stylebot on the Gallery's publish page.
          t('Publish')
        }
      </Button>

      {failed && (
        <p class="unpublished-error" role="alert">
          {t('Couldn’t open this style from Stylebot. Try again.')}
        </p>
      )}
    </SavedStyleRow>
  );
}
