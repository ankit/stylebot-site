import { type JSX } from 'preact';

import './Button.css';

export type ButtonStyle = {
  // The `danger` ones are for an action that removes something.
  variant?: 'primary' | 'outline' | 'danger' | 'danger-outline';
  size?: 'lg' | 'md' | 'sm';
};

type Props = Omit<JSX.ButtonHTMLAttributes<HTMLButtonElement>, 'size'> &
  ButtonStyle;

/**
 * The classes for a button's look, shared with ButtonLink.
 */
export function buttonClass({
  variant = 'primary',
  size = 'md',
  class: className,
}: ButtonStyle & { class?: unknown }) {
  const classes = ['btn', `btn-${variant}`];

  if (size !== 'md') {
    classes.push(`btn-${size}`);
  }

  if (className) {
    classes.push(String(className));
  }

  return classes.join(' ');
}

export default function Button({
  variant,
  size,
  class: className,
  ...rest
}: Props) {
  return (
    <button
      type="button"
      class={buttonClass({ variant, size, class: className })}
      {...rest}
    />
  );
}
