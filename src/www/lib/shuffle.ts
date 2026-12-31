import { resizedScreenshotUrl, screenshotSrcset } from '@/gallery/lib/api';

import { CARD_COUNT, type WelcomeStyle } from './welcome';

// The screenshot's width on a card, for its img `sizes`: three columns, then
// two, then a row to scroll.
export const CARD_SIZES =
  '(min-width: 1180px) 362px, (min-width: 900px) 32vw, (min-width: 620px) 48vw, 80vw';

// Where cards are at least this wide together, they gather into a pile.
const PILE_MIN_WIDTH = 600;
const TILTS = [-7, 4, -3, 6, -5, 3];

function shuffled<T>(items: Array<T>) {
  const result = [...items];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

/**
 * The first styles to show together, each for a different site.
 */
export function firstStyles(styles: Array<WelcomeStyle>) {
  const sites = new Set<string>();
  const first: Array<WelcomeStyle> = [];

  for (const style of styles) {
    if (!sites.has(style.site)) {
      sites.add(style.site);
      first.push(style);
    }
  }

  return first.slice(0, CARD_COUNT);
}

/**
 * Random styles to show after `shown`, with none of those.
 */
export const pickNext = (
  styles: Array<WelcomeStyle>,
  shown: Array<WelcomeStyle>,
) => firstStyles(shuffled(styles.filter((style) => !shown.includes(style))));

/**
 * Loads the styles' screenshots at the size their cards will use. Resolves
 * once all have loaded or failed.
 */
export const preloadCovers = (styles: Array<WelcomeStyle>) =>
  Promise.allSettled(
    styles.map(({ cover }) => {
      const image = new Image();

      image.sizes = CARD_SIZES;
      image.srcset = screenshotSrcset(cover);
      image.src = resizedScreenshotUrl(cover, 960);

      return image.decode();
    }),
  );

const isPile = (grid: HTMLElement) => grid.clientWidth >= PILE_MIN_WIDTH;

const cardsOf = (grid: HTMLElement) =>
  Array.from(grid.children) as Array<HTMLElement>;

/**
 * Where a card is while it's off the table: in a messy pile in the middle of
 * the grid, or faded out just below its place on narrow screens.
 */
function awayFrame(grid: HTMLElement, card: HTMLElement, i: number): Keyframe {
  if (!isPile(grid)) {
    return { transform: 'translateY(16px) scale(0.97)', opacity: 0 };
  }

  const x = grid.clientWidth / 2 - card.offsetLeft - card.offsetWidth / 2;
  const y = grid.clientHeight / 2 - card.offsetTop - card.offsetHeight / 2;
  const tilt = TILTS[i % TILTS.length];

  return {
    transform: `translate(${x}px, ${y}px) rotate(${tilt}deg) scale(0.82)`,
  };
}

/**
 * Moves the grid's cards off the table, from wherever they are. Resolves once
 * they're all there, where they stay.
 */
export function gatherCards(grid: HTMLElement) {
  let timing = { duration: 160, stagger: 0 };

  if (isPile(grid)) {
    timing = { duration: 280, stagger: 18 };
  }

  return Promise.all(
    cardsOf(grid).map(
      (card, i) =>
        card.animate([{ ...awayFrame(grid, card, i), offset: 1 }], {
          duration: timing.duration,
          delay: i * timing.stagger,
          easing: 'cubic-bezier(0.5, 0, 0.8, 0.4)',
          fill: 'forwards',
        }).finished,
    ),
  );
}

/**
 * Deals the grid's cards, just rendered, out to their places.
 */
export function dealCards(grid: HTMLElement) {
  let timing = { duration: 260, stagger: 35 };

  if (isPile(grid)) {
    timing = { duration: 480, stagger: 60 };
  }

  cardsOf(grid).forEach((card, i) => {
    card.animate([{ ...awayFrame(grid, card, i), offset: 0 }], {
      duration: timing.duration,
      delay: i * timing.stagger,
      easing: 'cubic-bezier(0.2, 0.9, 0.25, 1)',
      fill: 'backwards',
    });
  });
}
