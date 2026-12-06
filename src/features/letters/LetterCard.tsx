import type { Letter } from '../../content/letters';
import { findVillager } from '../../content/villagers';
import { STATUS_LABEL, type DeskStatus } from './status';

interface Props {
  letter: Letter;
  status: DeskStatus;
  selected: boolean;
  onSelect: () => void;
}

export function LetterCard({ letter, status, selected, onSelect }: Props) {
  const from = findVillager(letter.senderId)?.name ?? 'Someone';
  const to = findVillager(letter.recipientId)?.name ?? 'someone';
  return (
    <button type="button" className={`letter-card letter-card--${status}`} aria-current={selected ? 'true' : undefined} onClick={onSelect}>
      <span className="letter-card__route">From {from} <span aria-hidden="true">→</span><span className="sr-only">to</span> {to}</span>
      <span className="letter-card__subject">{letter.subject}</span>
      <span className="letter-card__preview">{letter.preview}</span>
      <span className="letter-card__status">
        <span aria-hidden="true">{status === 'delivered' ? '✓' : status === 'ready' ? '✉' : '•'}</span> {STATUS_LABEL[status]}
      </span>
    </button>
  );
}
