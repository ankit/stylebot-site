import { type WelcomeStyle } from '@/www/lib/welcome';

import { usePreview } from '@/gallery/hooks/usePreview';
import { useStylebotAvailability } from '@/gallery/hooks/useStylebotAvailability';

import Button from '@/components/Button';
import ButtonLink from '@/components/ButtonLink';
import CheckIcon from '@/components/icons/CheckIcon';

import { type Translate } from '@/i18n/t';

import './WelcomePreview.css';

type Props = { style: WelcomeStyle; t: Translate };

/**
 * Previews a style on its site in Stylebot. Until Stylebot answers, or
 * without it, the button goes to the style's page on the gallery.
 */
export default function WelcomePreview({ style, t }: Props) {
  const availability = useStylebotAvailability();
  const { state, preview } = usePreview(style.id);
  const label = t('Preview on {site}', { site: style.siteName });

  if (state.status === 'installed') {
    return (
      <div class="welcome-preview">
        <p class="welcome-preview-installed" role="status">
          <CheckIcon size={16} />
          {t('Installed')}
        </p>
      </div>
    );
  }

  if (availability !== 'available' || state.status === 'checking') {
    return (
      <div class="welcome-preview">
        <ButtonLink href={style.href} target="_blank" rel="noopener" size="lg">
          {label}
        </ButtonLink>
      </div>
    );
  }

  return (
    <div class="welcome-preview">
      <Button size="lg" disabled={state.status === 'opening'} onClick={preview}>
        {label}
      </Button>

      {state.status === 'opened' && (
        <p role="status">
          {t('Opened in a new tab. If you like it, install it from there.')}
        </p>
      )}

      {state.status === 'failed' && (
        <p role="alert">{t('Couldn’t open the preview. Try again.')}</p>
      )}
    </div>
  );
}
