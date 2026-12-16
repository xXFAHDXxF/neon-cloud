let ctx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AudioCtor = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtor) return null;
  if (!ctx) ctx = new AudioCtor();
  if (ctx.state === "suspended") void ctx.resume().catch(() => undefined);
  return ctx;
}

function tone(freq: number, duration: number, type: OscillatorType = "sine", gainPeak = 0.035, delay = 0) {
  const audio = getCtx();
  if (!audio) return;
  const now = audio.currentTime + delay;
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(audio.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export type SfxKind = "switch" | "nav" | "success" | "error" | "click";

export function playSfx(kind: SfxKind, enabled: boolean) {
  if (!enabled) return;
  try {
    if (kind === "switch") {
      tone(340, 0.14, "triangle", 0.03, 0);
      tone(620, 0.18, "sine", 0.028, 0.06);
      tone(920, 0.22, "sine", 0.02, 0.12);
    } else if (kind === "nav") {
      tone(520, 0.08, "sine", 0.022, 0);
      tone(740, 0.09, "sine", 0.016, 0.03);
    } else if (kind === "success") {
      tone(523.25, 0.13, "sine", 0.032, 0);
      tone(659.25, 0.15, "sine", 0.03, 0.07);
      tone(783.99, 0.22, "sine", 0.028, 0.14);
    } else if (kind === "error") {
      tone(220, 0.14, "sawtooth", 0.022, 0);
      tone(165, 0.2, "sawtooth", 0.02, 0.08);
    } else {
      tone(680, 0.05, "sine", 0.018, 0);
    }
  } catch {
    /* ignore audio errors on restricted browsers */
  }
}
