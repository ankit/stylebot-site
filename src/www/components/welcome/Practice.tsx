import { useRef } from 'preact/hooks';

import BrowserFrame from '@/www/components/BrowserFrame';
import SiteAddress from '@/www/components/SiteAddress';
import { useRestyled } from '@/www/hooks/useRestyled';

import CheckIcon from '@/components/icons/CheckIcon';
import InspectorIcon from '@/components/icons/InspectorIcon';
import SbIcon from '@/components/icons/SbIcon';

import { type Catalog, translator } from '@/i18n/t';

import ShortcutKeys from './ShortcutKeys';

import './Practice.css';

type Props = { strings: Catalog };

/**
 * A plain 1990s homepage to restyle with Stylebot, with the steps beside it,
 * which notices once its headline has changed.
 */
export default function Practice({ strings }: Props) {
  const t = translator(strings);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const twinRef = useRef<HTMLDivElement>(null);
  const restyled = useRestyled(headlineRef, twinRef);
  // i18n: The headline of a sample page that looks like a personal website from the 1990s
  const headline = t('Welcome to my homepage!');
  // i18n: {keys} is the keyboard shortcut, shown as keycaps: Alt Shift M or ⌥ ⇧ M
  const [beforeKeys, afterKeys] = t(
    'Click its icon in the toolbar, or press {keys}.',
  ).split('{keys}');

  return (
    <div class="practice">
      <ol class="practice-steps">
        <li>
          <div class="practice-icon" aria-hidden="true">
            <SbIcon size={22} />
          </div>
          <strong>{t('Open Stylebot')}</strong>
          <span>
            {beforeKeys}
            <ShortcutKeys />
            {afterKeys}
          </span>
        </li>
        <li>
          <div class="practice-icon" aria-hidden="true">
            <InspectorIcon size={18} />
          </div>
          <strong>{t('Click the headline')}</strong>
          <span>{t('Anything on a page can be picked like this.')}</span>
        </li>
        <li class={restyled ? 'is-done' : undefined}>
          <div class="practice-icon" aria-hidden="true">
            {restyled && <CheckIcon size={18} />}
            {!restyled && <span class="practice-swatch" />}
          </div>
          <strong>{t('Change its color or size')}</strong>
          <span role="status">
            {restyled &&
              t('That’s your first style. It works like this on any site.')}
            {!restyled && t('The page updates as you go.')}
          </span>
        </li>
      </ol>

      <BrowserFrame address={<SiteAddress site="stylebot.dev" />}>
        <div class="practice-page">
          <h3 ref={headlineRef} id="headline" class="practice-headline">
            {headline}
          </h3>
          <div
            ref={twinRef}
            class="practice-headline is-twin"
            aria-hidden="true"
          >
            {headline}
          </div>

          <p>
            {t(
              'This space is here for you to practice on. Change anything you like.',
            )}
          </p>

          <p class="practice-updated">{t('Last updated March 3, 1998')}</p>
        </div>
      </BrowserFrame>
    </div>
  );
}
