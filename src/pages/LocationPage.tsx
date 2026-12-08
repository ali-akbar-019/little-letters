import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { SceneImage } from '../components/SceneImage';
import { EmptyState } from '../components/EmptyState';
import { findLocation } from '../content/locations';
import { BagSection } from '../features/letters/BagSection';
import { findVillager } from '../content/villagers';
import { useGame, visitLocation } from '../lib/store';
import { isUnlocked } from '../lib/story';
import '../features/village/village.css';

export function LocationPage() {
  const { locationId } = useParams();
  const game = useGame();
  const loc = findLocation(locationId);
  const open = !!loc && isUnlocked(loc.unlock, game);

  useEffect(() => {
    if (loc && open) visitLocation(loc.id);
  }, [loc, open]);

  const back = <Link className="back-link" to="/village">← Back to the village</Link>;

  if (!loc) {
    return (
      <div className="page">
        {back}
        <EmptyState asPage title="That place isn’t on the map" message="Head back to the village and pick somewhere from the list." />
      </div>
    );
  }
  if (!open) {
    return (
      <div className="page">
        {back}
        <EmptyState
          asPage
          title={`${loc.name} is not open yet`}
          message={`This place is not open yet. Keep exploring the village and its letters. ${loc.lockedHint}`}
        />
      </div>
    );
  }
  return (
    <div className="page">
      {back}
      <h1>{loc.name}</h1>
      <p className="lede">{loc.description}</p>
      <SceneImage src={loc.backgroundSrc} alt={loc.backgroundAlt} className="banner location-hero" eager />
      {loc.villagerIds.length > 0 && (
        <ul className="here-list" aria-label="Who is here">
          {loc.villagerIds.map((id) => {
            const v = findVillager(id);
            return v ? <li key={id}><Link to={`/villagers/${v.id}`}><strong>{v.name}</strong>, {v.role}</Link></li> : null;
          })}
        </ul>
      )}
      <BagSection locationId={loc.id} />
      {loc.primaryAction ? (
        <Link className="btn btn--primary" to={loc.primaryAction.to}>{loc.primaryAction.label}</Link>
      ) : (
        <p>Nobody here has anything for you just yet.</p>
      )}
    </div>
  );
}
