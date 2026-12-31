import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';

// An img's `src` and `srcset`.
export type Picture = { src: string; srcset: string };

/**
 * A picture in a small, modern format at each of the widths.
 */
export async function picture(
  src: ImageMetadata,
  widths: Array<number>,
): Promise<Picture> {
  const image = await getImage({ src, widths, format: 'avif', quality: 60 });

  return { src: image.src, srcset: image.srcSet.attribute };
}
