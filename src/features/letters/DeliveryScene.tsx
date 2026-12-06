import { useEffect, useRef, useState } from 'react';
import { Modal } from '../../components/Modal';
import { SceneImage } from '../../components/SceneImage';
import type { Letter } from '../../content/letters';
import { findCollectible } from '../../content/collectibles';
import { findVillager } from '../../content/villagers';

interface Props {
  letter: Letter;
  rewardId?: string;
  onClose: () => void;
}

export function DeliveryScene({ letter, rewardId, onClose }: Props) {
  const lines = letter.response.lines;
  const reward = rewardId ? findCollectible(rewardId) : undefined;
  const total = lines.length + (reward ? 1 : 0);
  const [i, setI] = useState(0);
  const next = useRef<HTMLButtonElement>(null);
  const speaker = findVillager(letter.response.speakerId);
  const showingReward = !!reward && i === lines.length;
  const last = i === total - 1;

  useEffect(() => next.current?.focus(), [i]);

  return (
    <Modal labelledBy="delivery-title" onClose={onClose}>
      <div className="stamp-row">
        <SceneImage src="props/prop-04.webp" alt="" decorative className="stamp" eager />
        <h2 id="delivery-title">{showingReward ? 'A keepsake for your shelf' : 'Letter delivered'}</h2>
      </div>

      {showingReward && reward ? (
        <div className="reward" aria-live="polite">
          <SceneImage src={reward.assetSrc} alt="" decorative className="reward__img" eager />
          <h3>{reward.name}</h3>
          <p>{reward.description}</p>
        </div>
      ) : (
        <div className="dialogue" aria-live="polite">
          {speaker && <SceneImage src={speaker.portraitSrc} alt="" decorative className="dialogue__face" eager />}
          <div>
            <p className="dialogue__name">{speaker?.name}</p>
            <p className="dialogue__line">{lines[i]}</p>
          </div>
        </div>
      )}

      <div className="actions">
        <button ref={next} type="button" className="btn btn--primary" onClick={() => (last ? onClose() : setI(i + 1))}>
          {last ? 'Close' : 'Next'}
        </button>
      </div>
    </Modal>
  );
}
