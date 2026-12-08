import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { EmptyState } from '../components/EmptyState';
import { SceneImage } from '../components/SceneImage';
import { findLocation } from '../content/locations';
import { findVillager } from '../content/villagers';
import { DialogueBox } from '../features/dialogue/DialogueBox';
import { pickDialogue } from '../features/dialogue/engine';
import { useGame } from '../lib/store';
import '../features/journal/journal.css';

export function VillagerPage() {
  const { villagerId } = useParams();
  const game = useGame();
  const [talking, setTalking] = useState(false);
  const villager = findVillager(villagerId);

  if (!villager) {
    return (
      <div className="page">
        <Link className="back-link" to="/journal">← Back to the journal</Link>
        <EmptyState asPage title="Nobody by that name lives here" message="Try the character notes in your journal." />
      </div>
    );
  }
  const home = findLocation(villager.homeLocationId);
  const here = game.currentLocationId === villager.homeLocationId;
  const picked = pickDialogue(villager.id, game);

  return (
    <div className="page">
      <Link className="back-link" to="/journal">← Back to the journal</Link>
      <div className="profile">
        <SceneImage src={villager.portraitSrc} alt={`Portrait of ${villager.name}`} className="profile__portrait" eager />
        <div>
          <h1>{villager.name}</h1>
          <p className="lede">{villager.role}</p>
          <p>{villager.shortBio}</p>
          <ul className="tags" aria-label="Personality">
            {villager.personalityTags.map((t) => <li key={t}>{t}</li>)}
          </ul>
          {home && <p className="profile__home">You will usually find them at the <Link to={`/village/${home.id}`}>{home.name}</Link>.</p>}
        </div>
      </div>

      <section aria-labelledby="talk-h" className="talk">
        <h2 id="talk-h">Conversation</h2>
        {talking ? (
          <DialogueBox speaker={villager} lines={picked.lines} onDone={() => setTalking(false)} />
        ) : here ? (
          <button type="button" className="btn btn--primary" onClick={() => setTalking(true)}>Talk to {villager.name}</button>
        ) : (
          <p>Go to the {home?.name ?? 'village'} to talk to {villager.name}.</p>
        )}
      </section>
    </div>
  );
}
