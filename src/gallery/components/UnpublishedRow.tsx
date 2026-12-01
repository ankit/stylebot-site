import { usePublishFromStylebot } from '@/gallery/hooks/usePublishFromStylebot';
import { publishProfile, type SavedStyle } from '@/gallery/lib/bridge';
import { timeAgo } from '@/gallery/lib/format';

import Button from '@/components/Button';

import { type Locale } from '@/i18n/locales';
import { type Translate } from '@/i18n/t';

import './UnpublishedRow.css';

type Props = {
  style: SavedStyle;
  site: string;
  locale: Locale;
  t: Translate;
};

/**
 * One of a site's styles saved in Stylebot that isn't in the Gallery: its
 * profile's name, its url when it's more than the site, when it last
 * changed, and Publish.
 */
export default function UnpublishedRow({ style, site, locale, t }: Props) {
  const { publish, busy, failed } = usePublishFromStylebot(() =>
    publishProfile(style.url, style.profileId),
  );

  return (
    <li class="unpublished-row">
      <div class="unpublished-main">
        <div class="unpublished-name">
          {style.profileName ||
            // i18n: The name of a style's unnamed profile, as Stylebot calls it.
            t('Default', { context: 'profile' })}
        </div>

        <div class="unpublished-meta">
          {style.url !== site && (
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
        </div>
      </div>

      <div class="unpublished-actions">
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
      </div>
    </li>
  );
}
