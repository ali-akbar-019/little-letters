import { useState } from 'react';
import { SceneImage } from '../../components/SceneImage';
import { COLLECTIBLES } from '../../content/collectibles';
import { LETTERS } from '../../content/letters';
import { findVillager } from '../../content/villagers';
import { useGame } from '../../lib/store';
import './keepsakes.css';

export function Shelf() {
  const { collectedIds } = useGame();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = COLLECTIBLES.find((c) => c.id === selectedId && collectedIds.includes(c.id));
  const source = selected && LETTERS.find((l) => l.rewardId === selected.id);

  return (
    <>
      <p className="lede" aria-live="polite">{collectedIds.length} of {COLLECTIBLES.length} found</p>
      <ul className="shelf">
        {COLLECTIBLES.map((c) => {
          const found = collectedIds.includes(c.id);
          return (
            <li key={c.id}>
              {found ? (
                <button type="button" className="tile" aria-pressed={c.id === selectedId} onClick={() => setSelectedId(c.id === selectedId ? null : c.id)}>
                  <SceneImage src={c.assetSrc} alt="" decorative className="tile__img" />
                  <span className="tile__name">{c.name}</span>
                </button>
              ) : (
                <div className="tile tile--hidden">
                  <SceneImage src={c.assetSrc} alt="" decorative className="tile__img tile__img--silhouette" />
                  <span className="tile__name">Undiscovered</span>
                </div>
              )}
            </li>
          );
        })}
      </ul>
      {selected && (
        <section className="keepsake-detail card" aria-labelledby="keepsake-h">
          <SceneImage src={selected.assetSrc} alt={selected.name} className="keepsake-detail__img" />
          <div>
            <h2 id="keepsake-h">{selected.name}</h2>
            <p>{selected.description}</p>
            {source && <p className="save-meta">Came with “{source.subject}”, a reply from {findVillager(source.response.speakerId)?.name}.</p>}
          </div>
        </section>
      )}
    </>
  );
}
