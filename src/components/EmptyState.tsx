import { SceneImage } from './SceneImage';

interface Props {
  title: string;
  message: string;
  prop?: string; // asset path of a small illustration
  /** Use h1 when the empty state is the whole page. */
  asPage?: boolean;
}

export function EmptyState({ title, message, prop, asPage }: Props) {
  const Heading = asPage ? 'h1' : 'h2';
  return (
    <section className="empty" aria-labelledby="empty-title">
      {prop && <SceneImage src={prop} alt="" decorative className="empty__prop" />}
      <Heading id="empty-title">{title}</Heading>
      <p>{message}</p>
    </section>
  );
}
