import BrowserFrame from '@/www/components/BrowserFrame';
import SiteAddress from '@/www/components/SiteAddress';
import { useScenes } from '@/www/hooks/useScenes';
import { type Scene } from '@/www/lib/scenes';

import { type Catalog, translator } from '@/i18n/t';

import EditorCursor from './EditorCursor';
import EditorShot from './EditorShot';

import './EditorTabs.css';

type Props = { scenes: Array<Scene>; strings: Catalog };

/**
 * The editor at work on an article: a button for each kind of change, which
 * plays it.
 */
export default function EditorTabs({ scenes, strings }: Props) {
  const t = translator(strings);
  const { ref, picked, shown, opened, step, playing, play } = useScenes(scenes);
  const { path, picks } = scenes.find(({ id }) => id === shown)!;

  return (
    <div class="editor-tabs">
      <div
        class="editor-tabs-buttons"
        role="group"
        aria-label={t('What you can change')}
      >
        {scenes.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={id === picked}
            onClick={() => play(id)}
          >
            {label}
          </button>
        ))}
      </div>

      <div class="editor-tabs-window">
        <BrowserFrame address={<SiteAddress site="en.wikipedia.org" />}>
          <div ref={ref} class="editor-tabs-stage">
            {scenes
              .filter(({ id }) => opened.includes(id))
              .map(({ id, shots }) => (
                <div key={id} data-scene={id}>
                  {shots.map((shot, i) => (
                    <EditorShot
                      key={i}
                      shot={shot}
                      hidden={id !== shown || i !== step}
                    />
                  ))}
                </div>
              ))}

            {playing && <EditorCursor path={path} picks={picks} />}
          </div>
        </BrowserFrame>
      </div>
    </div>
  );
}
