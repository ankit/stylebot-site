import type { ImageMetadata } from 'astro';

import { type Translate } from '@/i18n/t';

import { type Picture, picture } from './pictures';

export type SceneId = 'text' | 'layout' | 'hide' | 'code';

// The same step for each page theme, on wide screens and narrow ones.
type ShotPictures = { wide: Picture; narrow: Picture };

export type Shot = { alt: string; light: ShotPictures; dark: ShotPictures };

// Where the cursor starts and where it ends up, in percent of the picture.
type Path = [x: number, y: number, toX: number, toY: number];

export type Scene = {
  id: SceneId;
  label: string;
  shots: Array<Shot>;
  // Whether the cursor starts by picking what it's on.
  picks: boolean;
  // When each shot after the first shows, once the cursor has set off.
  times: Array<number>;
  path: { wide: Path; narrow: Path };
};

const files = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/home/editor/*.webp',
  { eager: true },
);

const file = (name: string) =>
  files[`/src/assets/home/editor/${name}.webp`].default;

const pictures = async (id: SceneId, step: number, theme: 'light' | 'dark') => {
  const wideFile = file(`${id}-${step}-wide-${theme}`);

  const [wide, narrow] = await Promise.all([
    picture(wideFile, [1140, wideFile.width]),
    picture(file(`${id}-${step}-narrow-${theme}`), [750, 1182]),
  ]);

  return { wide, narrow };
};

const shots = (id: SceneId, alts: Array<string>) =>
  Promise.all(
    alts.map(async (alt, step): Promise<Shot> => ({
      alt,
      light: await pictures(id, step, 'light'),
      dark: await pictures(id, step, 'dark'),
    })),
  );

/**
 * What the homepage shows the editor doing to an article.
 */
export const scenes = async (t: Translate): Promise<Array<Scene>> => [
  {
    id: 'text',
    label: t('Text'),
    shots: await shots('text', [
      t(
        'A Wikipedia article about the red panda with its title highlighted, and the Stylebot editor ready to pick something',
      ),
      t(
        'The Stylebot editor beside a Wikipedia article about the red panda with a cream background and serif text. The large title is still black',
      ),
      t(
        'The Stylebot editor beside a Wikipedia article about the red panda with a cream background and serif text. The large title is now orange',
      ),
    ]),
    picks: true,
    times: [950, 2300],
    path: { wide: [19.1, 10.1, 76.2, 96], narrow: [23, 8.3, 70, 96] },
  },
  {
    id: 'layout',
    label: t('Layout'),
    shots: await shots('layout', [
      t(
        'The same article with its small photo highlighted, and the editor ready to pick something',
      ),
      t(
        'The same article with a small photo, and the editor showing its size and margins',
      ),
      t(
        'The same article with a slightly larger photo, and the editor showing its size and margins',
      ),
      t(
        'The same article with a larger photo, and the editor showing its size and margins',
      ),
      t(
        'The same article with a large photo, and the editor showing its size and margins',
      ),
    ]),
    picks: true,
    times: [950, 2300, 2550, 2800],
    path: { wide: [19.2, 35.2, 77.6, 69], narrow: [26.1, 29.8, 78, 71.5] },
  },
  {
    id: 'hide',
    label: t('Hide'),
    shots: await shots('hide', [
      t(
        'The same article with its box of facts highlighted, and the editor ready to pick something',
      ),
      t(
        'The box of facts beside the article picked, with the Hide button in the editor',
      ),
      t(
        'The same article with the box of facts hidden, so the text fills the page',
      ),
    ]),
    picks: true,
    times: [950, 2300],
    path: { wide: [29.2, 44.8, 88.6, 25.6], narrow: [4.2, 42.1, 82.3, 26.4] },
  },
  {
    id: 'code',
    label: t('Code'),
    shots: await shots('code', [
      t(
        'The same article with the editor’s Code tab open, showing the CSS behind the new look',
      ),
      t('A new title color being typed into the CSS'),
      t('The new color typed in, and the title now green'),
    ]),
    picks: false,
    times: [1750, 2300],
    path: { wide: [30, 50, 80.6, 41], narrow: [20, 50, 72.4, 42] },
  },
];
