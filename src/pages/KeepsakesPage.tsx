import { EmptyState } from '../components/EmptyState';
import { Shelf } from '../features/keepsakes/Shelf';
import { earnedStamps } from '../features/keepsakes/stamps';
import { useGame } from '../lib/store';

export function KeepsakesPage() {
  const game = useGame();
  return (
    <div className="page">
      <h1>Keepsakes</h1>
      {game.collectedIds.length === 0 && earnedStamps(game).length === 0 ? (
        <EmptyState
          title="An empty shelf, ready for little discoveries"
          message="Stamps, postcards and small treasures will gather here."
          prop="props/prop-04.webp"
        />
      ) : (
        <Shelf />
      )}
    </div>
  );
}
