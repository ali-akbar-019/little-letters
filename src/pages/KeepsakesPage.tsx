import { EmptyState } from '../components/EmptyState';

export function KeepsakesPage() {
  return (
    <div className="page">
      <h1>Keepsakes</h1>
      <EmptyState
        title="An empty shelf, ready for little discoveries"
        message="Stamps, postcards and small treasures will gather here."
        prop="props/prop-04.webp"
      />
    </div>
  );
}
