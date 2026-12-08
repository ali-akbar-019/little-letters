import { useEffect, useState } from 'react';
import { EmptyState } from '../components/EmptyState';
import { SceneImage } from '../components/SceneImage';
import { COLLECTIBLES } from '../content/collectibles';
import { LETTERS } from '../content/letters';
import { LetterCard } from '../features/letters/LetterCard';
import { LetterReader } from '../features/letters/LetterReader';
import { visibleLetters } from '../features/letters/status';
import { useGame } from '../lib/store';
import '../features/letters/letters.css';

export function PostOfficePage() {
  const game = useGame();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  useEffect(() => {
    if (selectedId) window.scrollTo(0, 0);
  }, [selectedId]);
  const items = visibleLetters(LETTERS, game);
  const selected = items.find((i) => i.letter.id === selectedId);
  const groups = [
    { title: 'Waiting at the desk', items: items.filter((i) => i.status === 'waiting') },
    { title: 'In your bag', items: items.filter((i) => i.status === 'ready') },
    { title: 'Delivered', items: items.filter((i) => i.status === 'delivered') },
  ].filter((g) => g.items.length > 0);

  return (
    <div className="page page--wide">
      <h1>Post Office</h1>
      <SceneImage
        src="backgrounds/post-office-interior.webp"
        alt="Inside the post office: a wooden counter, pigeonhole shelves and a writing desk by a sunny window"
        className="banner banner--short"
        eager
      />
      {game.displayedIds.length > 0 && (
        <ul className="desk-shelf" aria-label="Keepsakes on your shelf">
          {game.displayedIds.map((id) => {
            const c = COLLECTIBLES.find((x) => x.id === id);
            return c ? (
              <li key={id}>
                <SceneImage src={c.assetSrc} alt="" decorative className="desk-shelf__img" />
                <span>{c.name}</span>
              </li>
            ) : null;
          })}
        </ul>
      )}
      {items.length === 0 ? (
        <EmptyState
          title="The post office is quiet for now"
          message="Take a little walk around the village."
          prop="props/prop-08.webp"
        />
      ) : (
        <div className={`desk${selected ? ' desk--reading' : ''}`}>
          <div className="desk__list">
            {groups.map((g) => (
              <section key={g.title} aria-label={g.title}>
                <h2>{g.title}</h2>
                <ul>
                  {g.items.map(({ letter, status }) => (
                    <li key={letter.id}>
                      <LetterCard letter={letter} status={status} selected={letter.id === selectedId} onSelect={() => setSelectedId(letter.id)} />
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
          <div className="desk__reader">
            {selected ? (
              <LetterReader key={selected.letter.id} letter={selected.letter} status={selected.status} onBack={() => setSelectedId(null)} />
            ) : (
              <p className="desk__hint">Pick a letter to read it.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
