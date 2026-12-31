import { type Scene } from '@/www/lib/scenes';

import './EditorCursor.css';

/**
 * A cursor that moves over the editor and clicks once there, after clicking
 * where it starts if it `picks` that.
 */
export default function EditorCursor({
  path,
  picks,
}: Pick<Scene, 'path' | 'picks'>) {
  const [x, y, toX, toY] = path.wide.map((at) => `${at}%`);
  const [narrowX, narrowY, narrowToX, narrowToY] = path.narrow.map(
    (at) => `${at}%`,
  );

  let className = 'editor-cursor';

  if (picks) {
    className += ' is-picking';
  }

  return (
    <span
      class={className}
      style={{
        '--wide-x': x,
        '--wide-y': y,
        '--wide-to-x': toX,
        '--wide-to-y': toY,
        '--narrow-x': narrowX,
        '--narrow-y': narrowY,
        '--narrow-to-x': narrowToX,
        '--narrow-to-y': narrowToY,
      }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24">
        <path
          d="M3 2v17.5l4.7-4.3 3 6.8 3.3-1.45-3-6.65h6.5z"
          fill="#16181d"
          stroke="#fff"
          stroke-width="1.6"
          stroke-linejoin="round"
        />
      </svg>
    </span>
  );
}
