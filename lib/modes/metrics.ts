import { Lang } from "../i18n";
import { TestSession } from "../stats";
import { createId, InputKind, Payload } from "../challenge/rules";
import { challengeUrl, normalizeName, validatePayload } from "../challenge/codec";
import { ChoiceTrial, SmartNextReason } from "./types";

const PHYSICAL_COPY: Record<
  Lang,
  {
    f1Dist: (ms: number, meters: string, soundMeters: number) => string;
    blinkFast: string;
    blinkWithin: string;
    blinkSlow: string;
  }
> = {
  en: {
    f1Dist: (ms, meters, soundMeters) =>
      `At 300 km/h, an F1 car travels ${meters} m in ${ms} ms · Sound travels ${soundMeters} m`,
    blinkFast: "Faster than a typical human blink (100–400 ms)",
    blinkWithin: "Within a single blink window (100–400 ms)",
    blinkSlow: "Longer than a typical blink (100–400 ms)",
  },
  zh: {
    f1Dist: (ms, meters, soundMeters) =>
      `300 km/h 的 F1 赛车在 ${ms} ms 内驶出 ${meters} 米 · 声音在空气中传播 ${soundMeters} 米`,
    blinkFast: "快于人类常见眨眼时长（100–400 ms）",
    blinkWithin: "相当于一次眨眼的时间窗口（100–400 ms）",
    blinkSlow: "慢于一次常见眨眼时长（100–400 ms）",
  },
  ko: {
    f1Dist: (ms, meters, soundMeters) =>
      `시속 300km F1 머신은 ${ms}ms 동안 ${meters}m 이동 · 소리는 공기 중에서 ${soundMeters}m 전파`,
    blinkFast: "일반적인 눈 깜빡임(100–400ms)보다 빠름",
    blinkWithin: "한 번 눈을 깜빡이는 시간(100–400ms) 범위 내",
    blinkSlow: "일반적인 눈 깜빡임(100–400ms)보다 느림",
  },
  ja: {
    f1Dist: (ms, meters, soundMeters) =>
      `時速300kmのF1マシンは ${ms}ms で ${meters}m 進行 · 音は空気中を ${soundMeters}m 進みます`,
    blinkFast: "一般的なまばたき（100–400ms）より速い反応",
    blinkWithin: "まばたき1回分（100–400ms）の時間帯",
    blinkSlow: "一般的なまばたき（100–400ms）より長め",
  },
  de: {
    f1Dist: (ms, meters, soundMeters) =>
      `Bei 300 km/h legt ein F1-Auto in ${ms} ms ${meters} m zurück · Schall wandert ${soundMeters} m`,
    blinkFast: "Schneller als ein typischer Lidschlag (100–400 ms)",
    blinkWithin: "Innerhalb eines typischen Lidschlags (100–400 ms)",
    blinkSlow: "Länger als ein typischer Lidschlag (100–400 ms)",
  },
  fr: {
    f1Dist: (ms, meters, soundMeters) =>
      `À 300 km/h, une F1 parcourt ${meters} m en ${ms} ms · Le son parcourt ${soundMeters} m`,
    blinkFast: "Plus rapide qu’un clignement d’œil typique (100–400 ms)",
    blinkWithin: "Dans la fenêtre d’un clignement d’œil (100–400 ms)",
    blinkSlow: "Plus long qu’un clignement d’œil typique (100–400 ms)",
  },
  vi: {
    f1Dist: (ms, meters, soundMeters) =>
      `Ở tốc độ 300 km/h, xe F1 đi được ${meters} m trong ${ms} ms · Âm thanh truyền ${soundMeters} m`,
    blinkFast: "Nhanh hơn một cái chớp mắt thông thường (100–400 ms)",
    blinkWithin: "Nằm trong khoảng một cái chớp mắt (100–400 ms)",
    blinkSlow: "Chậm hơn một cái chớp mắt thông thường (100–400 ms)",
  },
};

export function f1DistanceAt300Kmh(ms: number): number {
  const metersPerMs = 300_000 / 3_600_000; // 0.083333... m/ms
  return Number((ms * metersPerMs).toFixed(1));
}

export function formatPhysicalComparison(ms: number, lang: Lang): string {
  const safeMs = Math.max(0, Math.round(ms));
  const meters = f1DistanceAt300Kmh(safeMs).toFixed(1);
  const soundMeters = Math.round(safeMs * 0.343);
  const copy = PHYSICAL_COPY[lang] ?? PHYSICAL_COPY.en;
  return copy.f1Dist(safeMs, meters, soundMeters);
}

export function formatBlinkReference(ms: number, lang: Lang): string {
  const copy = PHYSICAL_COPY[lang] ?? PHYSICAL_COPY.en;
  if (ms < 180) return copy.blinkFast;
  if (ms <= 400) return copy.blinkWithin;
  return copy.blinkSlow;
}

export interface EmojiShareInput {
  mode: "classic" | "f1" | "audio" | "choice" | "stroop";
  avgMs: number | null;
  bestMs?: number | null;
  times?: (number | null)[];
  accuracyPct?: number;
  correctCount?: number;
  totalCount?: number;
  jumpStarts?: number;
  isPersonalBest?: boolean;
  url?: string;
}

const MODE_LABELS: Record<EmojiShareInput["mode"], { icon: string; name: string }> = {
  classic: { icon: "⚡", name: "Reaction Test" },
  f1: { icon: "🏎️", name: "F1 Lights Out" },
  audio: { icon: "🔊", name: "Audio Reaction" },
  choice: { icon: "🎯", name: "Choice Reaction" },
  stroop: { icon: "🎨", name: "Stroop Reaction" },
};

export function speedEmoji(ms: number | null): string {
  if (ms === null || !Number.isFinite(ms)) return "❌";
  if (ms < 180) return "⚡";
  if (ms < 250) return "🟩";
  if (ms < 350) return "🟨";
  return "🟧";
}

export function formatEmojiShare(input: EmojiShareInput): string {
  const meta = MODE_LABELS[input.mode];
  const scoreParts: string[] = [];
  if (input.avgMs !== null) scoreParts.push(`${input.avgMs} ms`);
  if (
    input.accuracyPct !== undefined &&
    input.correctCount !== undefined &&
    input.totalCount !== undefined
  ) {
    scoreParts.push(`${input.correctCount}/${input.totalCount} (${input.accuracyPct}%)`);
  }
  if (input.bestMs !== undefined && input.bestMs !== null && input.bestMs !== input.avgMs) {
    scoreParts.push(`Best ${input.bestMs} ms`);
  }
  if (input.jumpStarts && input.jumpStarts > 0) {
    scoreParts.push(`Jump starts: ${input.jumpStarts}`);
  }
  const pbTag = input.isPersonalBest ? " (PB!)" : "";
  const line1 = `${meta.icon} ${meta.name} · ${scoreParts.join(" · ")}${pbTag}`;

  const roundBadges =
    input.times && input.times.length > 0
      ? input.times
          .slice(0, 10)
          .map((t) => `${speedEmoji(t)} ${t === null ? "X" : t}`)
          .join(" ")
      : "";

  const line3 = input.url || "https://reactiontimetestonline.com";
  return roundBadges ? `${line1}\n${roundBadges}\n${line3}` : `${line1}\n${line3}`;
}

export interface VisualAudioDelta {
  latestVisualAvg: number | null;
  bestVisualAvg: number | null;
  deltaVsLatest: number | null; // positive => audio is faster
  deltaVsBest: number | null;
}

export function computeVisualAudioDelta(
  audioAvgMs: number | null,
  visualHistory: TestSession[],
): VisualAudioDelta {
  if (audioAvgMs === null || visualHistory.length === 0) {
    return {
      latestVisualAvg: null,
      bestVisualAvg: null,
      deltaVsLatest: null,
      deltaVsBest: null,
    };
  }
  const latestVisualAvg = visualHistory[0].average;
  const bestVisualAvg = Math.min(...visualHistory.map((s) => s.average));
  return {
    latestVisualAvg,
    bestVisualAvg,
    deltaVsLatest: latestVisualAvg - audioAvgMs,
    deltaVsBest: bestVisualAvg - audioAvgMs,
  };
}

export interface F1Summary {
  completedStarts: number;
  bestMs: number | null;
  avgMs: number | null;
  medianMs: number | null;
  jumpStarts: number;
  distanceMeters300Kmh: number | null;
}

export function computeF1Summary(
  validTimes: number[],
  jumpStarts: number,
): F1Summary {
  if (validTimes.length === 0) {
    return {
      completedStarts: 0,
      bestMs: null,
      avgMs: null,
      medianMs: null,
      jumpStarts,
      distanceMeters300Kmh: null,
    };
  }
  const sorted = [...validTimes].sort((a, b) => a - b);
  const avgMs = Math.round(validTimes.reduce((s, t) => s + t, 0) / validTimes.length);
  const bestMs = sorted[0];
  const medianMs = sorted[Math.floor(sorted.length / 2)];
  return {
    completedStarts: validTimes.length,
    bestMs,
    avgMs,
    medianMs,
    jumpStarts,
    distanceMeters300Kmh: f1DistanceAt300Kmh(avgMs),
  };
}

export interface ChoiceSummary {
  total: number;
  correct: number;
  wrong: number;
  early: number;
  timeout: number;
  accuracyPct: number;
  avgHitMs: number | null;
  bestHitMs: number | null;
  congruentAvgMs: number | null;
  incongruentAvgMs: number | null;
  interferenceMs: number | null;
}

export function computeChoiceSummary(trials: ChoiceTrial[]): ChoiceSummary {
  const total = trials.length;
  const hits = trials.filter((t) => t.outcome === "hit" && t.timeMs !== null);
  const wrong = trials.filter((t) => t.outcome === "wrong").length;
  const early = trials.filter((t) => t.outcome === "early").length;
  const timeout = trials.filter((t) => t.outcome === "timeout").length;
  const accuracyPct = total > 0 ? Math.round((hits.length / total) * 100) : 0;

  const avg = (list: ChoiceTrial[]): number | null => {
    const times = list
      .filter((t) => t.outcome === "hit" && t.timeMs !== null)
      .map((t) => t.timeMs as number);
    if (times.length === 0) return null;
    return Math.round(times.reduce((s, t) => s + t, 0) / times.length);
  };

  const avgHitMs = avg(hits);
  const bestHitMs =
    hits.length > 0 ? Math.min(...hits.map((t) => t.timeMs as number)) : null;
  const congruentAvgMs = avg(hits.filter((t) => t.congruent));
  const incongruentAvgMs = avg(hits.filter((t) => !t.congruent));
  const interferenceMs =
    congruentAvgMs !== null && incongruentAvgMs !== null
      ? incongruentAvgMs - congruentAvgMs
      : null;

  return {
    total,
    correct: hits.length,
    wrong,
    early,
    timeout,
    accuracyPct,
    avgHitMs,
    bestHitMs,
    congruentAvgMs,
    incongruentAvgMs,
    interferenceMs,
  };
}

export function buildHomeChallengeInvite(
  rounds: number[],
  input: InputKind,
  rawNickname: string,
  origin: string,
  lang: Lang,
): { url: string; payload: Payload } | null {
  if (
    rounds.length !== 5 ||
    !rounds.every((v) => Number.isInteger(v) && v >= 0 && v < 5000)
  ) {
    return null;
  }
  const nickname = normalizeName(rawNickname);
  const payload = validatePayload({
    v: 1,
    rv: 1,
    mode: "classic",
    id: createId(),
    kind: "invite",
    target: {
      n: nickname,
      i: input,
      r: rounds,
    },
  });
  const url = challengeUrl(payload, origin, lang);
  return { url, payload };
}

export function getSmartNextStep(params: {
  source: "classic" | "f1" | "audio" | "choice";
  avgMs: number | null;
  lang?: Lang;
  hadEarly?: boolean;
  spreadMs?: number;
  isPersonalBest?: boolean;
  hasVisualHistory?: boolean;
}): { targetPath: string; reasonKey: SmartNextReason } {
  const lang = params.lang ?? "en";

  if (params.source === "classic") {
    if (params.hadEarly) {
      return {
        targetPath: lang === "en" ? "/reflex-test" : "/choice-reaction-time-test",
        reasonKey: "early_control",
      };
    }
    if (params.isPersonalBest || (params.avgMs !== null && params.avgMs < 200)) {
      return {
        targetPath: "/f1-reaction-time-test",
        reasonKey: "try_f1",
      };
    }
    if (params.spreadMs !== undefined && params.spreadMs > 60) {
      return {
        targetPath: "/blog/how-to-improve-reaction-time",
        reasonKey: "high_spread",
      };
    }
    return {
      targetPath: "/audio-reaction-time-test",
      reasonKey: "try_audio",
    };
  }

  if (params.source === "f1") {
    return {
      targetPath: "/audio-reaction-time-test",
      reasonKey: "try_audio",
    };
  }

  if (params.source === "audio") {
    if (!params.hasVisualHistory) {
      return { targetPath: "", reasonKey: "try_visual" };
    }
    return {
      targetPath: "/choice-reaction-time-test",
      reasonKey: "try_choice",
    };
  }

  return {
    targetPath: "/f1-reaction-time-test",
    reasonKey: "try_f1",
  };
}
