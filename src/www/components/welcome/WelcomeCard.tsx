import { CARD_SIZES } from '@/www/lib/shuffle';
import { type WelcomeStyle } from '@/www/lib/welcome';

import StyleShot from '@/gallery/components/StyleShot';

import { type Translate } from '@/i18n/t';

import WelcomeCardName from './WelcomeCardName';
import WelcomePreview from './WelcomePreview';

import './WelcomeCard.css';

type Props = { style: WelcomeStyle; preview: boolean; t: Translate };

/**
 * A gallery style: with a button to preview it, or linking to it.
 */
export default function WelcomeCard({ style, preview, t }: Props) {
  return (
    <article class="welcome-card">
      <div class="welcome-card-frame">
        <StyleShot site={style.site} cover={style.cover} sizes={CARD_SIZES} />
      </div>

      <WelcomeCardName style={style} linked={!preview} t={t} />

      <p>
        {
          // i18n: {author} is the username of the person who made a style
          t('by {author}', { author: style.author })
        }
      </p>

      {preview && <WelcomePreview style={style} t={t} />}
    </article>
  );
}
