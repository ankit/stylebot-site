import { useEffect, useState } from 'preact/hooks';

import './ShortcutKeys.css';

/**
 * The keys that open Stylebot, as they're printed on this computer's keyboard.
 */
export default function ShortcutKeys() {
  const [keys, setKeys] = useState(['Alt', 'Shift', 'M']);

  useEffect(() => {
    if (/mac/i.test(navigator.platform)) {
      setKeys(['⌥', '⇧', 'M']);
    }
  }, []);

  return (
    <span class="shortcut-keys">
      {keys.map((key) => (
        <kbd key={key}>{key}</kbd>
      ))}
    </span>
  );
}
