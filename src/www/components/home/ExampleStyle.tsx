import { type Example } from '@/www/lib/examples';

import { type Translate } from '@/i18n/t';

import './ExampleStyle.css';

type Props = { example: Example; hidden: boolean; t: Translate };

/**
 * Names an example's style, linking to it on the gallery. Screen readers also
 * hear its site, author and what it looks like.
 */
export default function ExampleStyle({ example, hidden, t }: Props) {
  const { siteName, name, author, href, description } = example;

  return (
    <span class="example-style" hidden={hidden}>
      <span class="sr-only">{siteName}: </span>
      <a href={href} target="_blank" rel="noopener">
        {name} <span aria-hidden="true">↗</span>
      </a>
      <span class="sr-only">
        {author && ` ${t('by {author}', { author })}`}. {description}
      </span>
    </span>
  );
}
