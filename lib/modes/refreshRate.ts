export interface RefreshRateEstimate {
  hz: number;
  frameMs: number;
}

const STANDARD_RATES = [60, 75, 90, 120, 144, 165, 240];

export function snapRefreshRate(rawHz: number): RefreshRateEstimate {
  for (const std of STANDARD_RATES) {
    if (Math.abs(rawHz - std) <= std * 0.06) {
      return { hz: std, frameMs: Number((1000 / std).toFixed(1)) };
    }
  }
  const hz = Math.max(30, Math.min(360, Math.round(rawHz)));
  return { hz, frameMs: Number((1000 / hz).toFixed(1)) };
}

export function estimateRefreshRate(
  onEstimate: (info: RefreshRateEstimate) => void,
): () => void {
  if (typeof window === "undefined" || typeof requestAnimationFrame !== "function") {
    return () => {};
  }

  let cancelled = false;
  let rafId = 0;
  let lastTs = 0;
  const deltas: number[] = [];
  const TARGET_SAMPLES = 40;

  const tick = (ts: number) => {
    if (cancelled) return;
    if (lastTs > 0) {
      const dt = ts - lastTs;
      if (dt >= 2 && dt <= 50) {
        deltas.push(dt);
      }
    }
    lastTs = ts;

    if (deltas.length >= TARGET_SAMPLES) {
      const sorted = [...deltas].sort((a, b) => a - b);
      const medianDt = sorted[Math.floor(sorted.length / 2)];
      if (medianDt > 0) {
        onEstimate(snapRefreshRate(1000 / medianDt));
      }
      return;
    }

    rafId = requestAnimationFrame(tick);
  };

  rafId = requestAnimationFrame(tick);
  return () => {
    cancelled = true;
    if (rafId) cancelAnimationFrame(rafId);
  };
}
