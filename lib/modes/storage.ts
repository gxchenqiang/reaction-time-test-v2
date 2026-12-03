const AUTO_NEXT_KEY = "rtt_auto_next";
const F1_BEST_KEY = "rtt_f1_best";
const AUDIO_BEST_KEY = "rtt_audio_best";
const CHOICE_BEST_KEY = "rtt_choice_best";

function readNumber(key: string): number | null {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const val = Number(raw);
    return Number.isFinite(val) && val > 0 ? val : null;
  } catch {
    return null;
  }
}

function writeNumberIfBest(key: string, candidateMs: number): number | null {
  if (!Number.isFinite(candidateMs) || candidateMs <= 0) return readNumber(key);
  const rounded = Math.round(candidateMs);
  const current = readNumber(key);
  const next = current === null ? rounded : Math.min(current, rounded);
  try {
    localStorage.setItem(key, String(next));
  } catch {
    /* localStorage optional */
  }
  return next;
}

export function loadAutoNext(): boolean {
  try {
    return localStorage.getItem(AUTO_NEXT_KEY) === "1";
  } catch {
    return false;
  }
}

export function saveAutoNext(enabled: boolean): void {
  try {
    localStorage.setItem(AUTO_NEXT_KEY, enabled ? "1" : "0");
  } catch {
    /* localStorage optional */
  }
}

export function loadF1Best(): number | null {
  return readNumber(F1_BEST_KEY);
}

export function saveF1Best(ms: number): number | null {
  return writeNumberIfBest(F1_BEST_KEY, ms);
}

export function loadAudioBest(): number | null {
  return readNumber(AUDIO_BEST_KEY);
}

export function saveAudioBest(ms: number): number | null {
  return writeNumberIfBest(AUDIO_BEST_KEY, ms);
}

export function loadChoiceBest(): number | null {
  return readNumber(CHOICE_BEST_KEY);
}

export function saveChoiceBest(ms: number): number | null {
  return writeNumberIfBest(CHOICE_BEST_KEY, ms);
}
