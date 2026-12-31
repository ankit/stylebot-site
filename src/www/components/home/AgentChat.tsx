import WindowDots from '@/www/components/WindowDots';

import ArrowUpIcon from '@/components/icons/ArrowUpIcon';
import CheckIcon from '@/components/icons/CheckIcon';
import PlusIcon from '@/components/icons/PlusIcon';

import { type Translate } from '@/i18n/t';

import AgentIcons from './AgentIcons';

import './AgentChat.css';

/**
 * A picture of a chat with a coding agent, with what it did ticked off.
 */
export default function AgentChat({ t }: { t: Translate }) {
  const done = [
    // i18n: A coding agent says what it did, in a chat.
    t('Opened the page'),
    // i18n: A coding agent says what it did, in a chat.
    t('Saved a new style'),
    // i18n: A coding agent says what it did, in a chat.
    t('Checked how it looks'),
  ];

  return (
    <div class="agent-chat">
      <div class="agent-chat-bar">
        <WindowDots />
        <AgentIcons />
      </div>

      <div class="agent-chat-messages">
        <p class="agent-chat-ask">
          {
            // i18n: What someone asks a coding agent for, in a chat.
            t('Make Hacker News look like a magazine, in dark mode.')
          }
        </p>

        <ul>
          {done.map((text) => (
            <li key={text}>
              <CheckIcon size={14} />
              {text}
            </li>
          ))}
        </ul>

        <p>
          {
            // i18n: The coding agent's answer, in a chat.
            t(
              'Done. I made the titles larger and the numbers orange. Want the text bigger too?',
            )
          }
        </p>
      </div>

      <div class="agent-chat-input" aria-hidden="true">
        <PlusIcon size={18} />

        <span class="agent-chat-send">
          <ArrowUpIcon />
        </span>
      </div>
    </div>
  );
}
