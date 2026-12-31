import { type ComponentChildren } from 'preact';

import { castSpell } from '@/www/lib/toss';

import SparkIcon from '@/components/icons/SparkIcon';
import WandIcon from '@/components/icons/WandIcon';

import './AnotherButton.css';

const COLORS = ['#ec4d86', '#1c9fc4', '#e0a218'];
const SPARK_SIZES = [20, 14, 18, 13, 20, 15, 18, 14, 17, 13];

type Props = {
  onClick: () => void;
  // When it's likely to be pressed soon.
  onReach: () => void;
  children: ComponentChildren;
};

/**
 * A button with a magic wand, which throws sparks when pressed.
 */
export default function AnotherButton({ onClick, onReach, children }: Props) {
  return (
    <button
      type="button"
      class="another-button"
      onPointerEnter={onReach}
      onFocus={onReach}
      onClick={(e) => {
        castSpell(e.currentTarget);
        onClick();
      }}
    >
      <span class="another-button-sparks" aria-hidden="true">
        {SPARK_SIZES.map((size, i) => (
          <SparkIcon key={i} size={size} color={COLORS[i % COLORS.length]} />
        ))}
      </span>

      <span class="another-button-wand">
        <WandIcon />
      </span>

      {children}
    </button>
  );
}
