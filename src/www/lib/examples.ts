import type { ImageMetadata } from 'astro';

import { styleHref } from '@/gallery/lib/paths';

import { LINKS } from '@/lib/links';

import { type Locale } from '@/i18n/locales';
import { type Translate } from '@/i18n/t';

import { type Picture, picture } from './pictures';

// A side of a picture whose corner is dark, so its label is light: at the
// bottom, where labels usually are, and at the top, where small screens have
// them.
type Darkness = { bottom: boolean; top: boolean };

type ExampleSource = {
  key: string;
  site: string;
  siteName: string;
  name: string;
  // Who made it, where screen readers should hear it.
  author?: string;
  style: { id: number; slug: string };
  // The part of the picture to keep where it's cropped, as an object-position.
  crop: string;
  before: Darkness;
  after: Darkness;
};

export type Example = Omit<ExampleSource, 'before' | 'after' | 'style'> & {
  href: string;
  description: string;
  before: Darkness & { picture: Picture; alt: string };
  after: Darkness & { picture: Picture; alt: string };
};

const DARK = { bottom: true, top: true };
const LIGHT = { bottom: false, top: false };
const DARK_TOP = { bottom: false, top: true };

const EXAMPLES: Array<ExampleSource> = [
  {
    key: 'wikipedia',
    site: 'en.wikipedia.org',
    siteName: 'Wikipedia',
    name: 'Wikipedia Reader',
    style: { id: 31, slug: 'wikipedia-reader' },
    crop: '48% 0',
    before: LIGHT,
    after: DARK,
  },
  {
    key: 'cosmic',
    site: 'chatgpt.com',
    siteName: 'ChatGPT',
    name: 'Cosmic-95',
    author: 'angie',
    style: { id: 106, slug: 'cosmic-95' },
    crop: '55% 0',
    before: DARK,
    after: DARK,
  },
  {
    key: 'youtube',
    site: 'youtube.com',
    siteName: 'YouTube',
    name: 'YouTube Customizer',
    author: 'm-anonymous',
    style: {
      id: 109,
      slug: 'youtube-customizer-home-search-watch-account-theme',
    },
    crop: '50% 0',
    before: LIGHT,
    after: DARK,
  },
  {
    key: 'hn',
    site: 'news.ycombinator.com',
    siteName: 'Hacker News',
    name: 'Daily HN Edition',
    style: { id: 1, slug: 'daily-hn-edition' },
    crop: '50% 0',
    before: LIGHT,
    after: LIGHT,
  },
  {
    key: 'gemini',
    site: 'gemini.google.com',
    siteName: 'Gemini',
    name: 'Gemini Reader',
    style: { id: 10, slug: 'gemini-reader' },
    crop: '62% 0',
    before: LIGHT,
    after: LIGHT,
  },
  {
    key: 'claude',
    site: 'claude.ai',
    siteName: 'Claude',
    name: 'Claude Reader',
    style: { id: 15, slug: 'claude-reader' },
    crop: '55% 0',
    before: DARK,
    after: DARK,
  },
  {
    key: 'calm',
    site: 'youtube.com',
    siteName: 'YouTube',
    name: 'Calm YouTube',
    style: { id: 3, slug: 'calm-youtube' },
    crop: '50% 0',
    before: LIGHT,
    after: DARK,
  },
  {
    key: 'xkcd',
    site: 'xkcd.com',
    siteName: 'xkcd',
    name: 'xkcd pink',
    author: 'chaotic-enby',
    style: { id: 97, slug: 'xkcd-pink' },
    crop: '50% 0',
    before: LIGHT,
    after: LIGHT,
  },
  {
    key: 'reader',
    site: 'chatgpt.com',
    siteName: 'ChatGPT',
    name: 'ChatGPT Reader',
    style: { id: 14, slug: 'chatgpt-reader' },
    crop: '55% 0',
    before: DARK,
    after: DARK,
  },
  {
    key: 'github',
    site: 'github.com',
    siteName: 'GitHub',
    name: 'Github Terminal',
    style: { id: 17, slug: 'github-terminal' },
    crop: '0 0',
    before: DARK_TOP,
    after: DARK,
  },
  {
    key: 'tomatoes',
    site: 'rottentomatoes.com',
    siteName: 'Rotten Tomatoes',
    name: 'Midnight Tomatoes',
    style: { id: 114, slug: 'midnight-tomatoes' },
    crop: '12% 0',
    before: DARK_TOP,
    after: DARK,
  },
  {
    key: 'reddit',
    site: 'reddit.com',
    siteName: 'Reddit',
    name: 'Reddit Zen',
    style: { id: 58, slug: 'reddit-zen' },
    crop: '50% 0',
    before: LIGHT,
    after: LIGHT,
  },
];

const descriptions = (t: Translate): Record<string, string> => ({
  wikipedia: t('A dark mode with a readable serif and fewer sidebars.'),
  cosmic: t('A purple Windows 95 look with stars.'),
  youtube: t('A grid of videos instead of a list, shown here in dark mode.'),
  hn: t('Laid out like a newspaper.'),
  gemini: t('Soft greys with serif text and headings.'),
  claude: t('Roomier text in a book serif, here in Catppuccin colors.'),
  calm: t('A dark mode with serif titles and no Shorts.'),
  xkcd: t('Pink backgrounds and buttons.'),
  reader: t('Warm Gruvbox colors and serif headings.'),
  github: t('A terminal look, here in Kanagawa colors.'),
  tomatoes: t('A dark mode that lets the movie posters stand out.'),
  reddit: t('Softer colors, quieter photos and no right sidebar.'),
});

const files = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/home/examples/*.webp',
  { eager: true },
);

// The largest is the original, so high-density screens scale it only once.
function shot(key: string, side: 'before' | 'after') {
  const src = files[`/src/assets/home/examples/${key}-${side}.webp`].default;

  return picture(src, [800, 1200, src.width]);
}

/**
 * The sites the homepage shows before and after a gallery style.
 */
export function examples(locale: Locale, t: Translate) {
  const described = descriptions(t);

  return Promise.all(
    EXAMPLES.map(
      async ({ style, before, after, ...example }): Promise<Example> => ({
        ...example,
        href: LINKS.gallery + styleHref(locale, style),
        description: described[example.key],
        before: {
          ...before,
          picture: await shot(example.key, 'before'),
          // i18n: Describes a picture of a website, such as YouTube
          alt: t('{site} as it normally looks', { site: example.siteName }),
        },
        after: {
          ...after,
          picture: await shot(example.key, 'after'),
          // i18n: Describes a picture of a website; {style} is a style's name, such as Calm YouTube
          alt: t('The same page with the {style} style', {
            style: example.name,
          }),
        },
      }),
    ),
  );
}
