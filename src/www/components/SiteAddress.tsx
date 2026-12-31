import Favicon from '@/gallery/components/Favicon';

import './SiteAddress.css';

type Props = { site: string; hidden?: boolean };

/**
 * A site's icon and hostname, for a BrowserFrame's address bar.
 */
export default function SiteAddress({ site, hidden }: Props) {
  return (
    <span class="site-address" hidden={hidden}>
      <Favicon site={site} size={16} />
      <span>{site}</span>
    </span>
  );
}
