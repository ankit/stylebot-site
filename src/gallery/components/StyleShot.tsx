import { resizedScreenshotUrl, screenshotSrcset } from '@/gallery/lib/api';

import Favicon from './Favicon';

import './StyleShot.css';

type Props = {
  site: string;
  // The path of the screenshot.
  cover: string;
  // Off where the site is already named, as on its own page.
  showSite?: boolean;
  // The screenshot's width in the layout, as an img `sizes`.
  sizes: string;
};

/**
 * A style's screenshot under a bar with its site's icon and name, for a card's
 * frame.
 */
export default function StyleShot({
  site,
  cover,
  showSite = true,
  sizes,
}: Props) {
  return (
    <>
      {showSite && (
        <span class="style-shot-bar">
          <Favicon site={site} />
          <span>{site}</span>
        </span>
      )}

      <img
        class="style-shot-image"
        src={resizedScreenshotUrl(cover, 960)}
        srcSet={screenshotSrcset(cover)}
        sizes={sizes}
        alt=""
        loading="lazy"
      />
    </>
  );
}
