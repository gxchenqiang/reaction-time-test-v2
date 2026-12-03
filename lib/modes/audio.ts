let sharedCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  try {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!Ctx) return null;
    if (!sharedCtx) sharedCtx = new Ctx();
    if (sharedCtx.state === "suspended") void sharedCtx.resume();
    return sharedCtx;
  } catch {
    return null;
  }
}

function playTone(
  freq: number,
  durationMs: number,
  options: { type?: OscillatorType; gain?: number; delaySec?: number } = {},
) {
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime + (options.delaySec ?? 0);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = options.type ?? "sine";
    osc.frequency.setValueAtTime(freq, now);
    const peak = options.gain ?? 0.08;
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(peak, now + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.001, now + durationMs / 1000);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + durationMs / 1000 + 0.01);
  } catch {
    /* Audio cues must never break timing */
  }
}

export function warmAudio(): void {
  void getAudioContext();
}

export function playTestBeep(): void {
  playTone(880, 75, { type: "sine", gain: 0.09 });
}

export function playAudioStimulus(): void {
  playTone(1000, 90, { type: "sine", gain: 0.14 });
}

export function playF1LightBeep(step: number): void {
  const freq = 420 + Math.max(0, Math.min(4, step)) * 20;
  playTone(freq, 55, { type: "triangle", gain: 0.07 });
}

export function playHitCue(): void {
  playTone(587.33, 45, { type: "sine", gain: 0.06 });
}

export function playEarlyCue(): void {
  playTone(210, 120, { type: "triangle", gain: 0.08 });
}

export function playPbChord(): void {
  playTone(523.25, 110, { type: "sine", gain: 0.06, delaySec: 0 });
  playTone(659.25, 110, { type: "sine", gain: 0.06, delaySec: 0.07 });
  playTone(783.99, 160, { type: "sine", gain: 0.07, delaySec: 0.14 });
}

export function triggerHaptic(pattern: number | number[] = 12): void {
  if (typeof navigator === "undefined" || typeof navigator.vibrate !== "function") {
    return;
  }
  try {
    navigator.vibrate(pattern);
  } catch {
    /* Haptics are optional */
  }
}
