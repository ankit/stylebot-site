import { useEffect, useRef, useState } from 'preact/hooks';

import { type Scene, type SceneId } from '@/www/lib/scenes';
import { loadPictures } from '@/www/lib/toss';

import { reducedMotion } from '@/lib/motion';

// How much of the stage must show before the first scene plays.
const IN_VIEW = 0.5;

/**
 * Plays scenes on the element `ref` is on: the first once it scrolls into
 * view, and any other when picked. A scene's pictures load when it's `opened`,
 * and it shows once they have.
 */
export function useScenes(scenes: Array<Scene>) {
  const [picked, setPicked] = useState<SceneId>(scenes[0].id);
  const [shown, setShown] = useState<SceneId>(scenes[0].id);
  const [opened, setOpened] = useState<Array<SceneId>>([scenes[0].id]);
  const [step, setStep] = useState(0);
  // Counts plays, so picking the same scene again replays it.
  const [run, setRun] = useState(0);
  const [playing, setPlaying] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const play = (id: SceneId) => {
    setPicked(id);
    setOpened((ids) => [...new Set([...ids, id])]);
    setPlaying(false);
    setRun((n) => n + 1);
  };

  useEffect(() => {
    if (run > 0 || !ref.current) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          play(scenes[0].id);
        }
      },
      { threshold: IN_VIEW },
    );

    observer.observe(ref.current);

    return () => observer.disconnect();
  }, [run, scenes]);

  useEffect(() => {
    if (run === 0 || !ref.current) {
      return;
    }

    const { times } = scenes.find(({ id }) => id === picked)!;
    const images = Array.from(
      ref.current.querySelectorAll<HTMLImageElement>(
        `[data-scene="${picked}"] img`,
      ),
    ).filter((image) => image.getClientRects().length > 0);
    let timers: Array<number> = [];
    let stopped = false;

    loadPictures(images).then(() => {
      if (stopped) {
        return;
      }

      setShown(picked);

      if (reducedMotion()) {
        setStep(times.length);

        return;
      }

      setStep(0);
      setPlaying(true);
      timers = times.map((time, i) =>
        window.setTimeout(() => setStep(i + 1), time),
      );
    });

    return () => {
      stopped = true;
      timers.forEach(clearTimeout);
    };
  }, [run, picked, scenes]);

  return { ref, picked, shown, opened, step, playing, play };
}
