import { setSettings, useSettings } from '../lib/settings';

export function SettingsPage() {
  const { reducedMotion } = useSettings();
  return (
    <div className="page">
      <h1>Settings</h1>
      <section className="card" aria-labelledby="motion-h">
        <h2 id="motion-h">Motion</h2>
        <label className="switch">
          <input
            type="checkbox"
            checked={reducedMotion}
            onChange={(e) => setSettings({ reducedMotion: e.target.checked })}
          />
          <span>
            <strong>Reduce motion</strong>
            <small>Turns off transitions and animations. Starts from your device setting.</small>
          </span>
        </label>
      </section>
    </div>
  );
}
