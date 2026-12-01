import { type SavedStyle } from '@/gallery/lib/bridge';

import { type Locale } from '@/i18n/locales';
import { type Translate } from '@/i18n/t';

import Favicon from './Favicon';
import UnpublishedRow from './UnpublishedRow';

import './UnpublishedSite.css';

type Props = {
  site: string;
  styles: Array<SavedStyle>;
  locale: Locale;
  t: Translate;
};

/**
 * A site's styles saved in Stylebot that aren't in the Gallery, under its
 * icon and name.
 */
export default function UnpublishedSite({ site, styles, locale, t }: Props) {
  return (
    <li class="unpublished-site">
      <h2 class="unpublished-site-name">
        <Favicon site={site} size={20} />
        {site}
      </h2>

      <ul>
        {styles.map((style) => (
          <UnpublishedRow
            key={`${style.url} ${style.profileId}`}
            style={style}
            site={site}
            locale={locale}
            t={t}
          />
        ))}
      </ul>
    </li>
  );
}
