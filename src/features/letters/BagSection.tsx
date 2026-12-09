import { useState } from 'react';
import { LETTERS, type Letter } from '../../content/letters';
import { findLocation } from '../../content/locations';
import { findVillager } from '../../content/villagers';
import { canDeliver } from '../../lib/delivery';
import { useGame } from '../../lib/store';
import { deliverLetter } from './actions';
import { DeliveryScene } from './DeliveryScene';

export function BagSection({ locationId }: { locationId: string }) {
  const game = useGame();
  const [scene, setScene] = useState<{ letter: Letter; rewardId?: string } | null>(null);
  const [message, setMessage] = useState('');
  const inBag = LETTERS.filter((l) => game.letters[l.id] === 'ready');

  const deliver = (letter: Letter) => {
    const result = deliverLetter(letter, locationId);
    if (result.ok) {
      setMessage(`Delivered: ${letter.subject}`);
      setScene({ letter, rewardId: result.rewardId });
    } else {
      setMessage(result.reason);
    }
  };

  return (
    <>
      <p className="notice notice--ok" role="status">{message}</p>
      {inBag.length > 0 && (
        <section className="bag" aria-labelledby="bag-h">
          <h2 id="bag-h">Letters in your bag</h2>
          <ul>
            {inBag.map((letter) => {
              const check = canDeliver(letter, locationId, game);
              const who = findVillager(letter.recipientId)?.name ?? 'the recipient';
              return (
                <li key={letter.id} className="card">
                  <strong>{letter.subject}</strong>
                  <span> for {who} at the {findLocation(letter.destinationLocationId)?.name}</span>
                  {check.ok ? (
                    <div className="actions">
                      <button type="button" className="btn btn--primary" onClick={() => deliver(letter)}>Deliver to {who}</button>
                    </div>
                  ) : (
                    <p className="bag__why">{check.reason}</p>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      )}
      {scene && <DeliveryScene letter={scene.letter} rewardId={scene.rewardId} onClose={() => {
          setScene(null);
          // The Deliver button is gone, so hand focus to the page content instead of the top of the document.
          window.setTimeout(() => document.getElementById('main')?.focus({ preventScroll: true }), 0);
        }} />}
    </>
  );
}
