import { EmptyState } from '../components/EmptyState';

export function JournalPage() {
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
