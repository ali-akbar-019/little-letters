import { EmptyState } from '../components/EmptyState';
import { Shelf } from '../features/keepsakes/Shelf';
import { useGame } from '../lib/store';

export function KeepsakesPage() {
  const { collectedIds } = useGame();
  return (
    <div className="page">
      <h1>Keepsakes</h1>
      {collectedIds.length === 0 ? (
        <EmptyState
          title="An empty shelf, ready for little discoveries"
          message="Postcards and small treasures will gather here."
          prop="props/prop-04.webp"
        />
      ) : (
        <Shelf />
      )}
    </div>
  );
}
