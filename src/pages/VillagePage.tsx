import { VillageExplorer } from '../features/village/VillageExplorer';

export function VillagePage() {
  return (
    <div className="page page--wide">
      <h1>The village</h1>
      <p className="lede">Choose a place to visit. Doors that are still closed will tell you how to open them.</p>
      <VillageExplorer />
    </div>
  );
}
