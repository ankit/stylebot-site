import { type Locale } from '@/i18n/locales';

type RestyleFont = {
  family: string;
  generic: 'serif' | 'monospace' | 'sans-serif';
  italic?: boolean;
  weight?: number;
  size?: string;
  spacing?: string;
};

type RestyleScript =
  | 'latin'
  | 'latin-ext'
  | 'vietnamese'
  | 'cyrillic'
  | 'ja'
  | 'ko'
  | 'zh-cn'
  | 'zh-tw';

const LATIN_FONTS: Array<RestyleFont> = [
  {
    family: 'DM Serif Display',
    generic: 'serif',
    italic: true,
    spacing: '-0.02em',
  },
  {
    family: 'JetBrains Mono',
    generic: 'monospace',
    weight: 500,
    size: '0.94em',
    spacing: '-0.06em',
  },
  {
    family: 'Silkscreen',
    generic: 'monospace',
    size: '0.72em',
    spacing: '0',
  },
  {
    family: 'Libre Caslon Text',
    generic: 'serif',
    weight: 700,
    size: '0.95em',
    spacing: '-0.02em',
  },
];

/*
 * The headline word's four styles, per script: each font is a Google Font
 * that covers the whole word, so no letter falls back to another font.
 */
const RESTYLE_FONTS: Record<RestyleScript, Array<RestyleFont>> = {
  latin: LATIN_FONTS,
  'latin-ext': [
    LATIN_FONTS[0],
    LATIN_FONTS[1],
    {
      family: 'Pixelify Sans',
      generic: 'monospace',
      weight: 500,
      size: '0.9em',
      spacing: '0',
    },
    LATIN_FONTS[3],
  ],
  vietnamese: [
    {
      family: 'Playfair Display',
      generic: 'serif',
      italic: true,
      spacing: '-0.02em',
    },
    {
      family: 'JetBrains Mono',
      generic: 'monospace',
      weight: 500,
      size: '0.88em',
      spacing: '-0.06em',
    },
    {
      family: 'VT323',
      generic: 'monospace',
      size: '1.1em',
      spacing: '0',
    },
    {
      family: 'Old Standard TT',
      generic: 'serif',
      weight: 700,
      size: '0.95em',
      spacing: '-0.02em',
    },
  ],
  cyrillic: [
    {
      family: 'Playfair Display',
      generic: 'serif',
      italic: true,
      spacing: '-0.02em',
    },
    {
      family: 'JetBrains Mono',
      generic: 'monospace',
      weight: 500,
      size: '0.94em',
      spacing: '-0.06em',
    },
    {
      family: 'Pixelify Sans',
      generic: 'monospace',
      weight: 500,
      size: '0.9em',
      spacing: '0',
    },
    {
      family: 'Old Standard TT',
      generic: 'serif',
      weight: 700,
      size: '0.95em',
      spacing: '-0.02em',
    },
  ],
  ja: [
    { family: 'Yuji Syuku', generic: 'serif', size: '0.96em', spacing: '0' },
    {
      family: 'M PLUS 1 Code',
      generic: 'monospace',
      weight: 500,
      size: '0.94em',
      spacing: '0',
    },
    {
      family: 'DotGothic16',
      generic: 'sans-serif',
      size: '0.94em',
      spacing: '0',
    },
    {
      family: 'Shippori Mincho',
      generic: 'serif',
      weight: 700,
      size: '0.95em',
      spacing: '0',
    },
  ],
  ko: [
    { family: 'Song Myung', generic: 'serif', size: '0.94em', spacing: '0' },
    {
      family: 'Nanum Gothic Coding',
      generic: 'monospace',
      size: '0.84em',
      spacing: '0',
    },
    {
      family: 'Do Hyeon',
      generic: 'sans-serif',
      size: '0.94em',
      spacing: '0',
    },
    {
      family: 'Nanum Myeongjo',
      generic: 'serif',
      weight: 800,
      size: '0.87em',
      spacing: '0',
    },
  ],
  'zh-cn': [
    {
      family: 'Ma Shan Zheng',
      generic: 'serif',
      spacing: '0',
    },
    {
      family: 'Noto Sans SC',
      generic: 'sans-serif',
      weight: 500,
      size: '0.94em',
      spacing: '0',
    },
    {
      family: 'ZCOOL QingKe HuangYou',
      generic: 'sans-serif',
      size: '0.94em',
      spacing: '0',
    },
    {
      family: 'Noto Serif SC',
      generic: 'serif',
      weight: 700,
      size: '0.95em',
      spacing: '0',
    },
  ],
  'zh-tw': [
    {
      family: 'LXGW WenKai TC',
      generic: 'serif',
      spacing: '0',
    },
    {
      family: 'Noto Sans TC',
      generic: 'sans-serif',
      weight: 500,
      size: '0.94em',
      spacing: '0',
    },
    {
      family: 'LXGW Marker Gothic',
      generic: 'sans-serif',
      size: '0.94em',
      spacing: '0',
    },
    {
      family: 'Noto Serif TC',
      generic: 'serif',
      weight: 700,
      size: '0.95em',
      spacing: '0',
    },
  ],
};

/**
 * Which set of fonts covers a word: by its letters, and for Chinese
 * characters, which are shared with Japanese, by the page's locale.
 */
function restyleScript(word: string, locale: Locale): RestyleScript {
  if (/\p{Script=Hangul}/u.test(word)) {
    return 'ko';
  }

  if (/[\p{Script=Hiragana}\p{Script=Katakana}]/u.test(word)) {
    return 'ja';
  }

  if (/\p{Script=Han}/u.test(word)) {
    if (locale === 'ja' || locale === 'ko' || locale === 'zh-tw') {
      return locale;
    }

    return 'zh-cn';
  }

  if (/\p{Script=Cyrillic}/u.test(word)) {
    return 'cyrillic';
  }

  if (
    // Vietnamese can spell tones as combining marks, which this matches too.
    // eslint-disable-next-line no-misleading-character-class
    /[\u01a0\u01a1\u01af\u01b0\u0300-\u036f\u1ea0-\u1ef9]/u.test(
      word.normalize('NFC'),
    )
  ) {
    return 'vietnamese';
  }

  return /[\u0100-\u024f]/u.test(word.normalize('NFC')) ? 'latin-ext' : 'latin';
}

const axes = ({ italic, weight }: RestyleFont) => {
  if (italic) {
    return ':ital@1';
  }

  return weight ? `:wght@${weight}` : '';
};

/**
 * What the headline word needs to change fonts: the stylesheet with just its
 * letters, the fonts to load up front, and the CSS variables for each style.
 */
export function restyleFonts(word: string, locale: Locale) {
  const fonts = RESTYLE_FONTS[restyleScript(word, locale)];

  const families = fonts.map(
    (font) => `family=${font.family.replace(/ /g, '+')}${axes(font)}`,
  );

  return {
    href: `https://fonts.googleapis.com/css2?${families.join('&')}&display=swap&text=${encodeURIComponent(word)}`,
    loads: fonts.map(
      ({ family, italic, weight }) =>
        `${italic ? 'italic ' : ''}${weight ?? 400} 1em '${family}'`,
    ),
    style: fonts
      .map((font, i) =>
        [
          `--family-${i + 1}: '${font.family}', ${font.generic}`,
          `--style-${i + 1}: ${font.italic ? 'italic' : 'normal'}`,
          `--weight-${i + 1}: ${font.weight ?? 400}`,
          `--size-${i + 1}: ${font.size ?? '1em'}`,
          `--spacing-${i + 1}: ${font.spacing ?? 'normal'}`,
        ].join('; '),
      )
      .join('; '),
  };
}
