import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { Modal } from '../components/Modal';
import { SceneImage } from '../components/SceneImage';
import { SaveWarning } from '../features/save/SaveWarning';
import { startNewJourney, useSaveInfo } from '../lib/store';
import '../features/save/save.css';

export function TitlePage() {
  const navigate = useNavigate();
  const { status } = useSaveInfo();
  const [confirming, setConfirming] = useState(false);
  const [intro, setIntro] = useState(false);

  const begin = () => {
    startNewJourney();
    setConfirming(false);
    setIntro(true);
  };
  const enterVillage = () => {
    setIntro(false);
    navigate('/village');
  };

  return (
    <main className="title-screen">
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
        <SaveWarning />
        <div className="actions">
          {status === 'saved' && <Link className="btn btn--primary" to="/village">Continue</Link>}
          <button type="button" className={`btn${status === 'saved' ? '' : ' btn--primary'}`} onClick={() => (status === 'saved' ? setConfirming(true) : begin())}>
            New journey
          </button>
          <Link className="btn" to="/settings">Settings</Link>
        </div>
      </div>

      {confirming && (
        <ConfirmDialog title="Start a new journey?" confirmLabel="Start over" onConfirm={begin} onCancel={() => setConfirming(false)}>
          <p>Your saved progress, including delivered letters, unlocked places and keepsakes, will be replaced. Export it from Settings first if you want to keep a copy.</p>
        </ConfirmDialog>
      )}
      {intro && (
        <Modal labelledBy="intro-title" onClose={enterVillage}>
          <h2 id="intro-title">Welcome, postmaster</h2>
          <p>
            Elias kept this post office for forty years. He has left you a desk, a brass bell you should
            not touch, and a first letter waiting to be read.
          </p>
          <p>Read it, carry it to its recipient, and see where it leads. There is no clock, and nobody minds if you wander off.</p>
          <div className="actions">
            <button type="button" className="btn btn--primary" autoFocus onClick={enterVillage}>Begin</button>
          </div>
        </Modal>
      )}
    </main>
  );
}
