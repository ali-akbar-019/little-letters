import { useState } from 'react';
import { Link } from 'react-router-dom';
import { SceneImage } from '../../components/SceneImage';
import { LETTERS } from '../../content/letters';
import { LOCATIONS, type Location } from '../../content/locations';
import { pendingAt } from '../letters/status';
import { useGame } from '../../lib/store';
import { isUnlocked } from '../../lib/story';
import { Lock } from './Lock';
import './village.css';

export function VillageExplorer() {
  const game = useGame();
  const { currentLocationId } = game;
  const [notice, setNotice] = useState('');

  const state = (l: Location) => ({
    open: isUnlocked(l.unlock, game),
    here: l.id === currentLocationId,
  });
  const explain = (l: Location) => setNotice(`${l.name} isn't open yet. ${l.lockedHint}`);

  return (
    <>
      <div className="map-stage">
        <SceneImage
          src="backgrounds/village-map.webp"
          alt="Illustrated map of the village: a bakery, a bookshop, the post office, a fountain square and a riverside inn with a footbridge"
          className="map"
          eager
        />
        {LOCATIONS.map((l) => {
          const { open, here } = state(l);
          const pending = pendingAt(l.id, LETTERS, game);
          const style = { left: `${l.hotspot.x}%`, top: `${l.hotspot.y}%` };
          const body = (
            <>
              <span className="hotspot__dot" aria-hidden="true">{open ? '' : <Lock />}</span>
              <span className="hotspot__label">
                {l.name}
                {!open && <span className="sr-only">, locked</span>}
                {here && <span className="sr-only">, you are here</span>}
                {pending && <span className="sr-only">{pending === 'pickup' ? ', a new letter is waiting' : ', you have a letter to deliver here'}</span>}
              </span>
            </>
          );
          return open ? (
            <Link
              key={l.id}
              to={`/village/${l.id}`}
              className={`hotspot${here ? ' hotspot--here' : ''}${pending ? ' hotspot--mail' : ''}`}
              style={style}
              aria-current={here ? 'location' : undefined}
            >
              {body}
            </Link>
          ) : (
            <button
              key={l.id}
              type="button"
              className="hotspot hotspot--locked"
              style={style}
              aria-describedby="map-notice"
              onClick={() => explain(l)}
            >
              {body}
            </button>
          );
        })}
      </div>

      <p id="map-notice" className="notice" role="status">{notice}</p>

      <h2 className="list-h">Places to visit</h2>
      <ul className="place-list">
        {LOCATIONS.map((l) => {
          const { open, here } = state(l);
          const pending = pendingAt(l.id, LETTERS, game);
          const inner = (
            <>
              <span className="place__name">
                {!open && <Lock />} {l.name}
                {here && <span className="place__tag">You are here</span>}
                {!open && <span className="place__tag place__tag--locked">Locked</span>}
                {pending && <span className="place__tag place__tag--mail">{pending === 'pickup' ? 'New letter waiting' : 'Letter to deliver'}</span>}
              </span>
              <span className="place__desc">{open ? l.description : l.lockedHint}</span>
            </>
          );
          return (
            <li key={l.id}>
              {open ? (
                <Link className="place" to={`/village/${l.id}`} aria-current={here ? 'location' : undefined}>
                  {inner}
                </Link>
              ) : (
                <button type="button" className="place place--locked" aria-describedby="map-notice" onClick={() => explain(l)}>
                  {inner}
                </button>
              )}
            </li>
          );
        })}
      </ul>
    </>
  );
}
