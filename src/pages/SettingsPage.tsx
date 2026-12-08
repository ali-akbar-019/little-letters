import { useState, type ChangeEvent } from 'react';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { setSettings, useSettings } from '../lib/settings';
import { exportSaveText, importSave, resetProgress, useSaveInfo } from '../lib/store';
import { MAX_SAVE_BYTES, parseSave, type SaveFile } from '../lib/storage/saveService';
import '../features/save/save.css';

const when = (iso: string) => new Date(iso).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });

export function SettingsPage() {
  const { reducedMotion, sound } = useSettings();
  const save = useSaveInfo();
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [pending, setPending] = useState<{ save: SaveFile; dropped: number } | null>(null);
  const [resetting, setResetting] = useState(false);

  const doExport = () => {
    const blob = new Blob([exportSaveText()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `little-letters-save-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setError('');
    setMessage('Save exported.');
  };

  const onFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setMessage('');
    if (file.size > MAX_SAVE_BYTES) {
      setError('That file is too large to be a Little Letters save.');
      return;
    }
    const result = parseSave(await file.text());
    if (!result.ok) {
      setError(result.reason);
      return;
    }
    setError('');
    setPending({ save: result.save, dropped: result.dropped });
  };

  const confirmImport = () => {
    if (pending) importSave(pending.save);
    setPending(null);
    setMessage('Save imported. Your village has been restored.');
  };
  const confirmReset = () => {
    resetProgress();
    setResetting(false);
    setError('');
    setMessage('Progress reset. Your settings were kept.');
  };

  return (
    <div className="page">
      <h1>Settings</h1>
      <div className="settings-list">
        <section className="card" aria-labelledby="motion-h">
          <h2 id="motion-h">Motion</h2>
          <label className="switch">
            <input type="checkbox" checked={reducedMotion} onChange={(e) => setSettings({ reducedMotion: e.target.checked })} />
            <span>
              <strong>Reduce motion</strong>
              <small>Turns off transitions and animations. Starts from your device setting.</small>
            </span>
          </label>
        </section>

        <section className="card" aria-labelledby="sound-h">
          <h2 id="sound-h">Sound</h2>
          <label className="switch">
            <input type="checkbox" checked={sound} onChange={(e) => setSettings({ sound: e.target.checked })} />
            <span>
              <strong>Ambient sound</strong>
              <small>A soft breeze and the occasional chime. Off unless you turn it on.</small>
            </span>
          </label>
        </section>

        <section className="card" aria-labelledby="save-h">
          <h2 id="save-h">Saved progress</h2>
          <p className="save-meta">
            {save.status === 'saved' && save.updatedAt
              ? `Last saved ${when(save.updatedAt)}. Progress saves automatically on this device.`
              : save.status === 'unavailable'
                ? 'This browser is not letting Little Letters save. Export a copy to keep your progress.'
                : 'Nothing saved yet. Progress saves automatically on this device.'}
          </p>
          <div className="actions">
            <button type="button" className="btn" onClick={doExport}>Export save</button>
            <label className="btn file-btn">
              Import save
              <input type="file" className="sr-only" accept="application/json,.json" onChange={onFile} />
            </label>
            <button type="button" className="btn btn--danger" onClick={() => setResetting(true)}>Reset progress</button>
          </div>
          <p className="notice notice--ok" role="status">{message}</p>
          <p className="notice notice--error" role="alert">{error}</p>
        </section>
      </div>

      {pending && (
        <ConfirmDialog title="Replace your progress?" confirmLabel="Import" onConfirm={confirmImport} onCancel={() => setPending(null)}>
          <p>
            This save has {pending.save.deliveredLetterIds.length} delivered letters and {pending.save.collectedItemIds.length} keepsakes,
            last saved {when(pending.save.updatedAt)}. Importing replaces your current progress.
            {pending.dropped > 0 && ` ${pending.dropped} entries from a different version were skipped.`}
          </p>
        </ConfirmDialog>
      )}
      {resetting && (
        <ConfirmDialog title="Reset all progress?" confirmLabel="Reset progress" onConfirm={confirmReset} onCancel={() => setResetting(false)}>
          <p>
            This deletes your delivered letters, unlocked places, keepsakes and story progress on this device. Your settings stay as they are.
            Export a save first if you might want it back. This cannot be undone.
          </p>
        </ConfirmDialog>
      )}
    </div>
  );
}
