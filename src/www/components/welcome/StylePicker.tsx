import { useShuffle } from '@/www/hooks/useShuffle';
import { type WelcomeSite, type WelcomeStyle } from '@/www/lib/welcome';

import ShuffleIcon from '@/components/icons/ShuffleIcon';

import { LINKS } from '@/lib/links';

import { type Catalog, translator } from '@/i18n/t';

import WelcomeCard from './WelcomeCard';

import './StylePicker.css';

type Props = {
  styles: Array<WelcomeStyle>;
  sites: Array<WelcomeSite>;
  // The gallery's list of sites.
  sitesHref: string;
  strings: Catalog;
};

/**
 * Gallery styles to try right after installing: a few to start with, those
 * for a site picked from the buttons, or a shuffled set.
 */
export default function StylePicker({
  styles,
  sites,
  sitesHref,
  strings,
}: Props) {
  const t = translator(strings);
  const { site, shown, gridRef, toggleSite, shuffle } = useShuffle(styles);

  return (
    <div class="style-picker">
      <div class="style-picker-bar">
        <div class="style-picker-sites" role="group" aria-label={t('Sites')}>
          {sites.map((option) => (
            <button
              key={option.site}
              type="button"
              class="style-picker-site"
              aria-pressed={option.site === site}
              onClick={() => toggleSite(option.site)}
            >
              {option.name}
            </button>
          ))}

          <a
            class="style-picker-site is-more"
            href={sitesHref}
            target="_blank"
            rel="noopener"
          >
            {
              // i18n: The last of a row of buttons with websites' names; it opens the list of all sites
              t('More sites')
            }
          </a>
        </div>

        <button type="button" class="style-picker-shuffle" onClick={shuffle}>
          <ShuffleIcon />
          {
            // i18n: A button that shows other styles at random, like shuffling cards
            t('Shuffle')
          }
        </button>
      </div>

      <div ref={gridRef} class="style-picker-cards">
        {shown.map((style) => (
          <WelcomeCard key={style.id} style={style} t={t} />
        ))}
      </div>

      <a
        class="style-picker-gallery"
        href={LINKS.gallery}
        target="_blank"
        rel="noopener"
      >
        {t('Browse the Gallery →')}
      </a>
    </div>
  );
}
