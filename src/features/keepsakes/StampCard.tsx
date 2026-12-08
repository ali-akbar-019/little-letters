import { SceneImage } from '../../components/SceneImage';
import type { Villager } from '../../content/villagers';

/** A postage stamp drawn in code: perforated edge, the villager's portrait, and their name. */
export function StampCard({ villager, found }: { villager: Villager; found: boolean }) {
  return (
    <div className={`stamp-card${found ? '' : ' stamp-card--hidden'}`}>
      <svg className="stamp-card__paper" viewBox="0 0 120 150" aria-hidden="true" focusable="false">
        <rect x="4" y="4" width="112" height="142" fill="var(--paper-light)" />
        <rect x="4" y="4" width="112" height="142" fill="none" stroke="var(--paper)" strokeWidth="7" strokeDasharray="0 9.4" strokeLinecap="round" />
        <rect x="14" y="14" width="92" height="104" fill="none" stroke="var(--terracotta-deep)" strokeWidth="1.5" />
      </svg>
      <SceneImage src={villager.portraitSrc} alt="" decorative className="stamp-card__face" />
      <span className="stamp-card__name">{found ? villager.name : 'Undiscovered'}</span>
    </div>
  );
}
