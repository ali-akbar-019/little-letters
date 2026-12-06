import { SceneImage } from '../components/SceneImage';
import { EmptyState } from '../components/EmptyState';

export function PostOfficePage() {
  return (
    <div className="page">
      <h1>Post Office</h1>
      <SceneImage
        src="backgrounds/post-office-interior.webp"
        alt="Inside the post office: a wooden counter, pigeonhole shelves and a writing desk by a sunny window"
        className="banner"
        eager
      />
      <EmptyState
        title="The post office is quiet for now"
        message="Take a little walk around the village."
        prop="props/prop-08.webp"
      />
    </div>
  );
}
