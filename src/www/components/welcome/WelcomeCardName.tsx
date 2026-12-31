import { type WelcomeStyle } from '@/www/lib/welcome';

import { type Translate } from '@/i18n/t';

type Props = { style: WelcomeStyle; linked: boolean; t: Translate };

/**
 * A card's heading. Linked, it covers the whole card, on a page where the
 * cards are under a section's heading.
 */
export default function WelcomeCardName({ style, linked, t }: Props) {
  const { name, siteName, href } = style;

  if (!linked) {
    return <h2 title={name}>{name}</h2>;
  }

  return (
    <h3 title={name}>
      <a
        href={href}
        target="_blank"
        rel="noopener"
        aria-label={t('{name} for {site}', { name, site: siteName })}
      >
        {name}
      </a>
    </h3>
  );
}
