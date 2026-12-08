/** Soft synthesized ambience (a breeze and the occasional chime). No audio files, off by default. */
const NOTES = [523.25, 587.33, 659.25, 783.99, 880.0]; // C major pentatonic

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let timer: number | undefined;

if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (!ctx) return;
    void (document.hidden ? ctx.suspend() : ctx.resume());
  });
}

export function startAmbient() {
  if (ctx) {
    void ctx.resume();
    return;
  }
  const AC: typeof AudioContext | undefined =
    window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return;
  const c = new AC();
  const out = c.createGain();
  out.gain.value = 0;
  out.connect(c.destination);
  ctx = c;
  master = out;

  // Breeze: brown-ish noise, low-passed, with a very slow swell.
  const buf = c.createBuffer(1, c.sampleRate * 4, c.sampleRate);
  const data = buf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < data.length; i++) {
    last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02;
    data[i] = last * 3.5;
  }
  const noise = c.createBufferSource();
  noise.buffer = buf;
  noise.loop = true;
  const lp = c.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.value = 700;
  const swell = c.createGain();
  swell.gain.value = 0.35;
  const lfo = c.createOscillator();
  lfo.frequency.value = 0.07;
  const lfoDepth = c.createGain();
  lfoDepth.gain.value = 0.15;
  lfo.connect(lfoDepth);
  lfoDepth.connect(swell.gain);
  noise.connect(lp);
  lp.connect(swell);
  swell.connect(out);
  noise.start();
  lfo.start();
  out.gain.setTargetAtTime(0.5, c.currentTime, 1.5);

  const chime = () => {
    if (ctx !== c) return;
    const t = c.currentTime;
    const osc = c.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = NOTES[Math.floor(Math.random() * NOTES.length)];
    const env = c.createGain();
    env.gain.setValueAtTime(0, t);
    env.gain.linearRampToValueAtTime(0.05, t + 0.04);
    env.gain.exponentialRampToValueAtTime(0.0005, t + 2.5);
    osc.connect(env);
    env.connect(out);
    osc.start(t);
    osc.stop(t + 2.6);
    timer = window.setTimeout(chime, 6000 + Math.random() * 7000);
  };
  timer = window.setTimeout(chime, 2500);

  // Browsers keep audio suspended until the person interacts with the page.
  const resume = () => void c.resume();
  window.addEventListener('pointerdown', resume, { once: true });
  window.addEventListener('keydown', resume, { once: true });
}

export function stopAmbient() {
  window.clearTimeout(timer);
  timer = undefined;
  if (!ctx || !master) return;
  const c = ctx;
  master.gain.setTargetAtTime(0, c.currentTime, 0.3);
  ctx = null;
  master = null;
  window.setTimeout(() => void c.close(), 1200);
}
