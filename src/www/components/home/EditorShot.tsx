import { type Shot } from '@/www/lib/scenes';

import './EditorShot.css';

const NARROW = '(max-width: 559px)';
const NARROW_SIZES = 'calc(100vw - 34px)';
const WIDE_SIZES = 'min(1132px, 100vw)';

type Props = { shot: Shot; hidden: boolean };

/**
 * A step of a scene, in the page's theme. Only the picture for the current
 * theme and screen size loads.
 */
export default function EditorShot({ shot, hidden }: Props) {
  let className = 'editor-shot shot-image';

  if (hidden) {
    className += ' is-hidden';
  }

  return (
    <>
      {(['light', 'dark'] as const).map((theme) => (
        <picture key={theme} class={`${className} is-${theme}`}>
          <source
            media={NARROW}
            srcset={shot[theme].narrow.srcset}
            sizes={NARROW_SIZES}
          />
          <img
            src={shot[theme].wide.src}
            srcset={shot[theme].wide.srcset}
            sizes={WIDE_SIZES}
            alt={shot.alt}
            loading="lazy"
          />
        </picture>
      ))}
    </>
  );
}
