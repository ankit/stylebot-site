import { usePublishFromStylebot } from '@/gallery/hooks/usePublishFromStylebot';
import { publishProfile, type SavedStyle } from '@/gallery/lib/bridge';
import { siteOf } from '@/gallery/lib/savedStyles';

import Button from '@/components/Button';

import { type Translate } from '@/i18n/t';

import SavedStyleRow from './SavedStyleRow';

import './UnpublishedRow.css';

type Props = { style: SavedStyle; t: Translate };

/**
 * A style saved in Stylebot that isn't in the Gallery: its profile's name,
 * its site, or its url when it's more than that, and Publish.
 */
export default function UnpublishedRow({ style, t }: Props) {
  const { publish, busy, failed } = usePublishFromStylebot(() =>
    publishProfile(style.url, style.profileId),
  );

  return (
    <SavedStyleRow
      site={siteOf(style.url)}
      name={
        style.profileName ||
        // i18n: The name of a style's unnamed profile, as Stylebot calls it.
        t('Default', { context: 'profile' })
      }
      meta={<span>{style.url}</span>}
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
