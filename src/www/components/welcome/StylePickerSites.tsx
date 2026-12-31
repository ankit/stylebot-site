import { type WelcomeSite } from '@/www/lib/welcome';

import { type Translate } from '@/i18n/t';

import './StylePickerSites.css';

type Props = {
  options: Array<WelcomeSite>;
  // The gallery's list of sites.
  href: string;
  picked: string | null;
  onPick: (site: string) => void;
  t: Translate;
};

/**
 * Buttons that show the styles for a site.
 */
export default function StylePickerSites({
  options,
  href,
  picked,
  onPick,
  t,
}: Props) {
  return (
    <div class="style-picker-sites" role="group" aria-label={t('Sites')}>
      {options.map(({ site, name }) => (
        <button
          key={site}
          type="button"
          class="style-picker-site"
          aria-pressed={site === picked}
          onClick={() => onPick(site)}
        >
          {name}
        </button>
      ))}

      <a
        class="style-picker-site is-more"
        href={href}
        target="_blank"
        rel="noopener"
      >
        {
          // i18n: The last of a row of buttons with websites' names; it opens the list of all sites
          t('More sites')
        }
      </a>
    </div>
  );
}
