import { type Example } from '@/www/lib/examples';

import { type Translate } from '@/i18n/t';

import './ExamplePictures.css';

// The pictures' width: cropped at the sides on phones, then as wide as the
// frame.
const SIZES = '(max-width: 559px) 160vw, min(1050px, 100vw)';

type Props = { example: Example; index: number; hidden: boolean; t: Translate };

function labelClass({ bottom, top }: Example['before']) {
  const classes = ['example-label'];

  if (bottom) {
    classes.push('is-light');
  }

  if (top) {
    classes.push('is-light-on-top');
  }

  return classes.join(' ');
}

/**
 * An example's two pictures, the after one over the before one, cut off at
 * the slider's handle. They load once shown.
 */
export default function ExamplePictures({ example, index, hidden, t }: Props) {
  const { before, after, crop } = example;

  return (
    <div
      class="example-pictures"
      data-example-pictures={index}
      style={{ '--crop': crop }}
      hidden={hidden}
    >
      <img
        src={before.picture.src}
        srcset={before.picture.srcset}
        sizes={SIZES}
        alt={before.alt}
        loading="lazy"
      />
      <img
        class="is-after"
        src={after.picture.src}
        srcset={after.picture.srcset}
        sizes={SIZES}
        alt={after.alt}
        loading="lazy"
      />

      <span class={`${labelClass(before)} is-before`}>{t('Before')}</span>
      <span class={`${labelClass(after)} is-after`}>{t('After')}</span>
    </div>
  );
}
