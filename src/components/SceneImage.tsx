import { useState } from 'react';

interface Props {
  src: string; // path under public/assets
  alt: string;
  className?: string;
  decorative?: boolean;
  eager?: boolean;
}

/** Illustration with a designed fallback if the file is missing (spec state S-05). */
export function SceneImage({ src, alt, className = '', decorative, eager }: Props) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div
        className={`scene-fallback ${className}`}
        role={decorative ? undefined : 'img'}
        aria-label={decorative ? undefined : alt}
        aria-hidden={decorative || undefined}
      >
        {!decorative && <span>{alt}</span>}
      </div>
    );
  }
  return (
    <img
      className={className}
      src={`${import.meta.env.BASE_URL}assets/${src}`}
      alt={decorative ? '' : alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}
