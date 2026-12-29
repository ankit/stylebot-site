import { CARD_SIZES } from '@/www/lib/shuffle';
import { type WelcomeStyle } from '@/www/lib/welcome';

import { resizedScreenshotUrl, screenshotSrcset } from '@/gallery/lib/api';

import { type Translate } from '@/i18n/t';

import WelcomePreview from './WelcomePreview';

import './WelcomeCard.css';

type Props = { style: WelcomeStyle; t: Translate };

export default function WelcomeCard({ style, t }: Props) {
  return (
    <article class="welcome-card">
      <img
        class="welcome-card-shot"
        src={resizedScreenshotUrl(style.cover, 960)}
        srcSet={screenshotSrcset(style.cover)}
        sizes={CARD_SIZES}
        alt=""
      />

      <div class="welcome-card-body">
        <div class="welcome-card-head">
          <h2 title={style.name}>{style.name}</h2>
          <p>
            {
              // i18n: {author} is the username of the person who made a style
              t('by {author}', { author: style.author })
            }
          </p>
        </div>

        <WelcomePreview style={style} t={t} />
      </div>
    </article>
  );
}
