import { useRef, useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import { EmptyState } from '../components/EmptyState';
import { SceneImage } from '../components/SceneImage';
import { LETTERS } from '../content/letters';
import { ARCS } from '../content/stories';
import { findVillager, VILLAGERS } from '../content/villagers';
import { knownVillagerIds } from '../features/journal/known';
import { visibleLetters } from '../features/letters/status';
import { useGame } from '../lib/store';
import '../features/journal/journal.css';

const TABS = ['Stories', 'Characters', 'Letters'] as const;
type Tab = (typeof TABS)[number];

export function JournalPage() {
  const game = useGame();
  const [tab, setTab] = useState<Tab>('Stories');
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const items = visibleLetters(LETTERS, game);
  const delivered = items.filter((i) => i.status === 'delivered');

  const onKey = (e: KeyboardEvent, index: number) => {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    const next = (index + step + TABS.length) % TABS.length;
    setTab(TABS[next]);
    tabRefs.current[next]?.focus();
  };

  if (delivered.length === 0) {
    return (
      <div className="page">
        <h1>Story Journal</h1>
        <EmptyState
          title="Your journal is waiting for its first story"
          message="Deliveries and conversations will be written here as you go."
          prop="props/prop-06.webp"
        />
      </div>
    );
  }

  const known = knownVillagerIds(game);
  return (
    <div className="page">
      <h1>Story Journal</h1>
      <div role="tablist" aria-label="Journal sections" className="tabs">
        {TABS.map((t, i) => (
          <button
            key={t}
            ref={(el) => { tabRefs.current[i] = el; }}
            role="tab"
            id={`tab-${t}`}
            aria-selected={tab === t}
            aria-controls={`panel-${t}`}
            tabIndex={tab === t ? 0 : -1}
            className="tabs__tab"
            onClick={() => setTab(t)}
            onKeyDown={(e) => onKey(e, i)}
          >
            {t}
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} tabIndex={0} className="tabpanel">
        {tab === 'Stories' && (
          <ul className="arcs">
            {ARCS.filter((a) => items.some((i) => a.letterIds.includes(i.letter.id))).map((a) => {
              const done = a.letterIds.filter((id) => game.letters[id] === 'delivered').length;
              const complete = game.flags[a.completeFlag] === true;
              return (
                <li key={a.id} className="card">
                  <h2>{a.title}</h2>
                  <p>{a.summary}</p>
                  <p className="arcs__progress">
                    {complete ? 'Completed' : 'In progress'}: {done} of {a.letterIds.length} letters delivered
                  </p>
                </li>
              );
            })}
          </ul>
        )}

        {tab === 'Characters' && (
          <ul className="cast">
            {VILLAGERS.filter((v) => known.has(v.id)).map((v) => (
              <li key={v.id}>
                <Link to={`/villagers/${v.id}`} className="cast__card">
                  <SceneImage src={v.portraitSrc} alt="" decorative className="cast__face" />
                  <span><strong>{v.name}</strong><br />{v.role}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}

        {tab === 'Letters' && (
          <ul className="archive">
            {delivered.map(({ letter }) => (
              <li key={letter.id}>
                <details className="card">
                  <summary>
                    <strong>{letter.subject}</strong>{' '}
                    <span className="archive__route">{findVillager(letter.senderId)?.name} to {findVillager(letter.recipientId)?.name}</span>
                  </summary>
                  {letter.body.map((p, i) => <p key={i}>{p}</p>)}
                  <p><em>{letter.sign}</em></p>
                  <h3>{findVillager(letter.response.speakerId)?.name} replied</h3>
                  {letter.response.lines.map((l, i) => <p key={i}>{l}</p>)}
                </details>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
