import { useState } from 'preact/hooks';

import BrowserFrame from '@/www/components/BrowserFrame';
import SiteAddress from '@/www/components/SiteAddress';
import { useExample } from '@/www/hooks/useExample';
import { useIntro } from '@/www/hooks/useIntro';
import { useSweep } from '@/www/hooks/useSweep';
import { type Example } from '@/www/lib/examples';

import { type Catalog, translator } from '@/i18n/t';

import AnotherButton from './AnotherButton';
import ExamplePictures from './ExamplePictures';
import ExampleStyle from './ExampleStyle';

import './BeforeAfter.css';

type Props = { examples: Array<Example>; strings: Catalog };

/**
 * A site before and after a gallery style, with a handle to drag between them
 * and a button for another. BeforeAfter.astro picks which one shows first.
 */
export default function BeforeAfter({ examples, strings }: Props) {
  const t = translator(strings);
  const { position, move, sweep, peek } = useSweep();
  const { ref, shown, next, preload } = useExample(examples.length, sweep);
  const skipIntro = useIntro(ref, peek);
  const [moved, setMoved] = useState(false);

  let className = 'before-after-pictures';

  if (moved) {
    className += ' is-moved';
  }

  return (
    <div class="before-after">
      <div ref={ref} class="before-after-window">
        <BrowserFrame
          address={examples.map(({ key, site }, i) => (
            <SiteAddress key={key} site={site} hidden={i !== shown} />
          ))}
          action={
            <span class="before-after-style" role="status">
              {examples.map((example, i) => (
                <ExampleStyle
                  key={example.key}
                  example={example}
                  hidden={i !== shown}
                  t={t}
                />
              ))}
            </span>
          }
        >
          <div class={className} style={{ '--position': `${position}%` }}>
            {examples.map((example, i) => (
              <ExamplePictures
                key={example.key}
                example={example}
                index={i}
                hidden={i !== shown}
                t={t}
              />
            ))}

            <input
              type="range"
              min="0"
              max="100"
              value={position}
              aria-label={t('Drag to compare before and after')}
              onInput={(e) => {
                skipIntro();
                move(Number(e.currentTarget.value));
                setMoved(true);
              }}
            />

            <div class="before-after-bar" aria-hidden="true">
              <span class="before-after-knob">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="m8 7-5 5 5 5M16 7l5 5-5 5" />
                </svg>
              </span>
            </div>
          </div>
        </BrowserFrame>
      </div>

      <div class="before-after-another">
        <AnotherButton
          onClick={() => {
            skipIntro();
            next();
          }}
          onReach={preload}
        >
          {t('See another style')}
        </AnotherButton>
      </div>
    </div>
  );
}
