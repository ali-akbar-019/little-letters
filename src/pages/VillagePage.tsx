import { SceneImage } from '../components/SceneImage';

export function VillagePage() {
  return (
    <div className="page page--wide">
      <h1>The village</h1>
      <p className="lede">A handful of cottages, a fountain square and a footbridge over the stream.</p>
      <SceneImage
        src="backgrounds/village-map.webp"
        alt="Illustrated map of the village: a bakery, a bookshop, the post office, a fountain square and a riverside inn with a footbridge"
        className="map"
        eager
      />
    </div>
  );
}
