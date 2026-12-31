import { reducedMotion } from '@/lib/motion';

// How long a tossed picture waits for the next one's pictures.
const LOAD_TIMEOUT_MS = 1500;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Loads pictures that may be hidden, which lazy loading would leave. Resolves
 * once all have loaded or failed, or after a while.
 */
export const loadPictures = (images: Array<HTMLImageElement>) =>
  Promise.race([
    Promise.allSettled(
      images.map((image) => {
        image.loading = 'eager';

        return image.decode();
      }),
    ),
    wait(LOAD_TIMEOUT_MS),
  ]);

/**
 * Throws the picture off the table. The animation holds it there until it's
 * canceled.
 */
export const tossOut = (element: HTMLElement) =>
  element.animate(
    [
      { transform: 'none', opacity: 1 },
      {
        transform: 'translate(-14%, 3%) rotate(-7deg) scale(0.86)',
        opacity: 0,
      },
    ],
    {
      duration: 220,
      easing: 'cubic-bezier(0.5, 0, 0.8, 0.4)',
      fill: 'forwards',
    },
  );

/**
 * Brings the next picture in from the other side.
 */
export const tossIn = (element: HTMLElement) =>
  element.animate(
    [
      { transform: 'translate(12%, -4%) rotate(6deg) scale(0.88)', opacity: 0 },
      { transform: 'none', opacity: 1 },
    ],
    { duration: 460, easing: 'cubic-bezier(0.2, 1.3, 0.4, 1)' },
  );

function waveWand(wand: Element) {
  wand.animate(
    [
      { transform: 'rotate(0)' },
      { transform: 'rotate(-40deg)', offset: 0.35 },
      { transform: 'rotate(22deg) scale(1.15)', offset: 0.65 },
      { transform: 'rotate(0)' },
    ],
    { duration: 520, easing: 'ease-in-out' },
  );
}

/**
 * Sends a spark out from the middle of its button, each in its own direction.
 */
function flySpark(spark: Element, i: number, count: number) {
  const angle = (i / count) * Math.PI * 2 + 0.3;
  const x = Math.cos(angle) * (95 + (i % 3) * 22);
  const y = Math.sin(angle) * (48 + (i % 3) * 14);
  const at = (left: number, top: number) =>
    `translate(calc(-50% + ${left}px), calc(-50% + ${top}px))`;

  spark.animate(
    [
      { transform: `${at(0, 0)} scale(0.2)`, opacity: 0 },
      {
        transform: `${at(x * 0.75, y * 0.75)} rotate(60deg) scale(1.2)`,
        opacity: 1,
        offset: 0.45,
      },
      { transform: `${at(x, y + 14)} rotate(140deg) scale(0.2)`, opacity: 0 },
    ],
    { duration: 760, delay: 170 + i * 12, easing: 'ease-out' },
  );
}

/**
 * Waves the button's wand and throws its sparks.
 */
export function castSpell(button: HTMLElement) {
  if (reducedMotion()) {
    return;
  }

  const sparks = button.querySelectorAll('.another-button-sparks svg');

  button.querySelectorAll('.another-button-wand').forEach(waveWand);
  sparks.forEach((spark, i) => flySpark(spark, i, sparks.length));
}
