import { useShuffle } from '@/www/hooks/useShuffle';
import { type WelcomeSite, type WelcomeStyle } from '@/www/lib/welcome';

import ButtonLink from '@/components/ButtonLink';
import ShuffleIcon from '@/components/icons/ShuffleIcon';

import { LINKS } from '@/lib/links';

import { type Catalog, translator } from '@/i18n/t';

import StylePickerSites from './StylePickerSites';
import WelcomeCard from './WelcomeCard';

import './StylePicker.css';

type Props = {
  styles: Array<WelcomeStyle>;
  // Buttons for picking a site, with a link to the gallery's list of them.
  sites?: { options: Array<WelcomeSite>; href: string };
  // Whether cards try their style in Stylebot, rather than link to it.
  preview?: boolean;
  // Whether to start with a random set.
  random?: boolean;
  strings: Catalog;
};

/**
 * A few gallery styles, and a button for a random few more: to try right after
 * installing, or to look at on the homepage.
 */
export default function StylePicker({
  styles,
  sites,
  preview = false,
  random = false,
  strings,
}: Props) {
  const t = translator(strings);
  const { site, shown, gridRef, toggleSite, shuffle } = useShuffle(
    styles,
    random,
  );

  return (
    <div class="style-picker">
      {sites && (
        <StylePickerSites
          options={sites.options}
          href={sites.href}
          picked={site}
          onPick={toggleSite}
          t={t}
        />
      )}

      <div ref={gridRef} class="style-picker-cards">
        {shown.map((style) => (
          <WelcomeCard key={style.id} style={style} preview={preview} t={t} />
        ))}
      </div>

      <div class="style-picker-more">
        <button type="button" class="style-picker-shuffle" onClick={shuffle}>
          <ShuffleIcon />
          {
            // i18n: A button that shows other styles at random, like shuffling cards
            t('Shuffle')
          }
        </button>

        <ButtonLink
          variant="outline"
          size="lg"
          href={LINKS.gallery}
          target="_blank"
          rel="noopener"
        >
          {t('Browse the Gallery →')}
        </ButtonLink>
      </div>
    </div>
  );
}
