import { useEffect, useRef, useState } from 'react';
import { SceneImage } from '../../components/SceneImage';
import type { Villager } from '../../content/villagers';

interface Props {
  speaker: Villager;
  lines: string[];
  onDone: () => void;
}

export function DialogueBox({ speaker, lines, onDone }: Props) {
  const [i, setI] = useState(0);
  const btn = useRef<HTMLButtonElement>(null);
  const last = i === lines.length - 1;
  useEffect(() => btn.current?.focus(), [i]);

  return (
    <div className="dialogue dialogue--box card" aria-live="polite">
      <SceneImage src={speaker.portraitSrc} alt="" decorative className="dialogue__face" />
      <div className="dialogue__main">
        <p className="dialogue__name">{speaker.name}</p>
        <p className="dialogue__line">{lines[i]}</p>
        <button ref={btn} type="button" className="btn btn--primary" onClick={() => (last ? onDone() : setI(i + 1))}>
          {last ? 'Goodbye' : 'Next'}
        </button>
      </div>
    </div>
  );
}
