import { useState } from 'react';
import { Link } from 'react-router-dom';
import { SceneImage } from '../../components/SceneImage';
import type { Letter } from '../../content/letters';
import { findLocation } from '../../content/locations';
import { findVillager } from '../../content/villagers';
import { takeLetter } from './actions';
import { STATUS_LABEL, type DeskStatus } from './status';

interface Props {
  letter: Letter;
  status: DeskStatus;
  onBack: () => void;
}

export function LetterReader({ letter, status, onBack }: Props) {
  const [error, setError] = useState('');
  const sender = findVillager(letter.senderId);
  const recipient = findVillager(letter.recipientId);
  const place = findLocation(letter.destinationLocationId);

  if (!sender || !recipient || !place) {
    return (
      <div className="reader card" role="alert">
        <button type="button" className="btn reader__back" onClick={onBack}>← All letters</button>
        <p>This letter's details could not be loaded. It is safe in the post office. Try another letter.</p>
      </div>
    );
  }

  const take = () => {
    const result = takeLetter(letter);
    setError(result.ok ? '' : result.reason);
  };

  return (
    <article className="reader" aria-labelledby="reader-title">
      <button type="button" className="btn reader__back" onClick={onBack}>← All letters</button>
      <h2 id="reader-title">{letter.subject}</h2>

      <div className="recipient">
        <SceneImage src={recipient.portraitSrc} alt="" decorative className="recipient__face" />
        <p>
          <strong>For {recipient.name}</strong>, {recipient.role}
          <br />
          Find them at the {place.name}.
        </p>
        <span className={`badge badge--${status}`}>{STATUS_LABEL[status]}</span>
      </div>

      <div className="letter-paper">
        {letter.body.map((p, i) => <p key={i}>{p}</p>)}
        <p className="letter-paper__sign">{letter.sign}</p>
      </div>

      {status === 'waiting' && (
        <>
          <button type="button" className="btn btn--primary" onClick={take}>Take this letter</button>
          {error && <p className="notice" role="alert">{error}</p>}
        </>
      )}
      {status === 'ready' && (
        <p className="reader__next">
          It is in your bag. Visit the <Link to={`/village/${place.id}`}>{place.name}</Link> to deliver it to {recipient.name}.
        </p>
      )}
      {status === 'delivered' && (
        <section className="reader__reply" aria-label={`${recipient.name}'s reply`}>
          <h3>{findVillager(letter.response.speakerId)?.name ?? recipient.name} replied</h3>
          {letter.response.lines.map((l, i) => <p key={i}>{l}</p>)}
        </section>
      )}
    </article>
  );
}
