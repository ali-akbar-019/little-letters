import { Link } from 'react-router-dom';
import { SceneImage } from '../components/SceneImage';

export function TitlePage() {
  return (
    <div className="title-screen">
      <SceneImage
        src="backgrounds/title-village.webp"
        alt="A small illustrated village with a post office at its heart"
        className="title-screen__art"
        eager
      />
      <div className="title-screen__panel">
        <h1>Little Letters</h1>
        <p className="tagline">Small letters. Big little stories.</p>
        <p>
          Take over the village post office, carry letters to your neighbours, and slowly
          discover how their lives are tied together. There is no clock, and nobody minds
          if you wander off.
        </p>
        <div className="actions">
          <Link className="btn btn--primary" to="/village">New journey</Link>
          <Link className="btn" to="/settings">Settings</Link>
        </div>
      </div>
    </div>
  );
}
