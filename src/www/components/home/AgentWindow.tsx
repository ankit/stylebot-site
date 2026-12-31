import BrowserFrame from '@/www/components/BrowserFrame';
import SiteAddress from '@/www/components/SiteAddress';
import { type Picture } from '@/www/lib/pictures';

import { type Catalog, translator } from '@/i18n/t';

import './AgentWindow.css';

type Props = { picture: Picture; strings: Catalog };

/**
 * Hacker News as a coding agent restyled it.
 */
export default function AgentWindow({ picture, strings }: Props) {
  const t = translator(strings);

  return (
    <div class="agent-window">
      <BrowserFrame address={<SiteAddress site="news.ycombinator.com" />}>
        <img
          {...picture}
          class="agent-window-page"
          sizes="(max-width: 800px) 100vw, 630px"
          alt={t(
            'Hacker News restyled like a dark magazine, with large serif titles, big orange numbers and thin lines between stories',
          )}
          loading="lazy"
        />
      </BrowserFrame>
    </div>
  );
}
