import { useUpdateInstalled } from '@/gallery/hooks/useUpdateInstalled';
import { styleHref } from '@/gallery/lib/paths';
import {
  installedState,
  type InstalledStyle,
  type LatestStyle,
  siteOf,
} from '@/gallery/lib/savedStyles';

import { type Locale } from '@/i18n/locales';
import { type Translate } from '@/i18n/t';

import InstalledActions from './InstalledActions';
import InstalledStatus from './InstalledStatus';
import SavedStyleRow from './SavedStyleRow';

type Props = {
  style: InstalledStyle;
  latest: LatestStyle | undefined;
  canDiscard: boolean;
  onUpdated: () => void;
  locale: Locale;
  t: Translate;
};

/**
 * A style installed from the Gallery: its name, linking to its page while
 * the Gallery has it, its url, where it stands, and how to update it.
 */
export default function InstalledRow({
  style,
  latest,
  canDiscard,
  onUpdated,
  locale,
  t,
}: Props) {
  const { styleId, slug, version, edited } = style.gallery;
  const state = installedState(style, latest);
  const site = siteOf(style.url);
  const updating = useUpdateInstalled(styleId, onUpdated);
  let name = style.profileName || site;
  let latestVersion = version;

  if (latest && latest !== 'removed') {
    name = latest.name;
    latestVersion = latest.version;
  }

  return (
    <SavedStyleRow
      site={site}
      name={
        <>
          {state !== 'removed' && (
            <a href={styleHref(locale, { id: styleId, slug })}>{name}</a>
          )}

          {state === 'removed' && <span>{name}</span>}
        </>
      }
      meta={
        <>
          <span>{style.url}</span>

          <span aria-hidden="true">·</span>

          <InstalledStatus
            state={state}
            version={version}
            latestVersion={latestVersion}
            edited={edited}
            t={t}
          />
        </>
      }
    >
      <InstalledActions
        state={state}
        name={name}
        styleId={styleId}
        version={version}
        latestVersion={latestVersion}
        canDiscard={canDiscard}
        updating={updating}
        t={t}
      />
    </SavedStyleRow>
  );
}
