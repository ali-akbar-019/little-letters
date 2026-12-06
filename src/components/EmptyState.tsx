import { SceneImage } from './SceneImage';

interface Props {
  title: string;
  message: string;
  prop?: string; // asset path of a small illustration
}

export function EmptyState({ title, message, prop }: Props) {
  return (
    <section className="empty" aria-labelledby="empty-title">
      {prop && <SceneImage src={prop} alt="" decorative className="empty__prop" />}
      <h2 id="empty-title">{title}</h2>
      <p>{message}</p>
    </section>
  );
}
