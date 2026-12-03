"use client";

import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Lang, getLangPath } from "@/lib/i18n";
import { Translations } from "@/lib/translations";
import { getToolData, modeBundle } from "@/lib/modes/registry";
import { ChoiceColor, ChoiceSubmode, ChoiceTrial } from "@/lib/modes/types";
import {
  computeChoiceSummary,
  getSmartNextStep,
} from "@/lib/modes/metrics";
import { loadChoiceBest, saveChoiceBest } from "@/lib/modes/storage";
import {
  playEarlyCue,
  playHitCue,
  playPbChord,
  triggerHaptic,
  warmAudio,
} from "@/lib/modes/audio";
import ToolShareBar from "./ToolShareBar";

type ChoicePhase =
  | "idle"
  | "waiting"
  | "signal"
  | "feedback"
  | "interrupted"
  | "done";

const TOTAL_ROUNDS = 10;
const RESPONSE_TIMEOUT_MS = 2500;
const COLORS: ChoiceColor[] = ["red", "blue", "green", "amber"];

const TILE_META: Record<
  ChoiceColor,
  {
    num: string;
    dirHint: string;
    activeClass: string;
    idleClass: string;
    textColorClass: string;
  }
> = {
  red: {
    num: "1",
    dirHint: "1 · ↑ · W",
    activeClass: "bg-rose-500 text-white border-rose-300 ring-4 ring-rose-300/60",
    idleClass:
      "bg-rose-600/20 text-rose-100 border-rose-500/40 hover:bg-rose-600/35",
    textColorClass: "text-rose-400",
  },
  blue: {
    num: "2",
    dirHint: "2 · ← · A",
    activeClass: "bg-blue-500 text-white border-blue-300 ring-4 ring-blue-300/60",
    idleClass:
      "bg-blue-600/20 text-blue-100 border-blue-500/40 hover:bg-blue-600/35",
    textColorClass: "text-blue-400",
  },
  green: {
    num: "3",
    dirHint: "3 · ↓ · S",
    activeClass:
      "bg-emerald-500 text-slate-950 border-emerald-300 ring-4 ring-emerald-300/60",
    idleClass:
      "bg-emerald-600/20 text-emerald-100 border-emerald-500/40 hover:bg-emerald-600/35",
    textColorClass: "text-emerald-400",
  },
  amber: {
    num: "4",
    dirHint: "4 · → · D",
    activeClass:
      "bg-amber-400 text-slate-950 border-amber-200 ring-4 ring-amber-200/60",
    idleClass:
      "bg-amber-500/20 text-amber-100 border-amber-500/40 hover:bg-amber-500/35",
    textColorClass: "text-amber-300",
  },
};

function renderShapeIcon(color: ChoiceColor) {
  switch (color) {
    case "red":
      return (
        <svg aria-hidden="true" className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
          <circle cx="12" cy="12" r="7" />
        </svg>
      );
    case "blue":
      return (
        <svg aria-hidden="true" className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
          <polygon points="12,4 20,19 4,19" />
        </svg>
      );
    case "green":
      return (
        <svg aria-hidden="true" className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
          <rect x="5" y="5" width="14" height="14" rx="2" />
        </svg>
      );
    case "amber":
      return (
        <svg aria-hidden="true" className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
          <polygon points="12,3 21,12 12,21 3,12" />
        </svg>
      );
  }
}

function keyToColor(e: KeyboardEvent, submode: ChoiceSubmode): ChoiceColor | null {
  if (e.key === "1" || e.code === "Digit1" || e.code === "Numpad1") return "red";
  if (e.key === "2" || e.code === "Digit2" || e.code === "Numpad2") return "blue";
  if (e.key === "3" || e.code === "Digit3" || e.code === "Numpad3") return "green";
  if (e.key === "4" || e.code === "Digit4" || e.code === "Numpad4") return "amber";
  if (submode === "standard") {
    const lower = e.key.toLowerCase();
    if (e.code === "ArrowUp" || lower === "w") return "red";
    if (e.code === "ArrowLeft" || lower === "a") return "blue";
    if (e.code === "ArrowDown" || lower === "s") return "green";
    if (e.code === "ArrowRight" || lower === "d") return "amber";
  }
  return null;
}

export default function ChoiceReactionTest({
  lang,
  t,
}: {
  lang: Lang;
  t: Translations;
}) {
  const tool = getToolData(lang, "/choice-reaction-time-test");
  const copy = tool.interactive;
  const { ui } = modeBundle(lang);
  const colorNames = copy.colorNames ?? {
    red: "RED",
    blue: "BLUE",
    green: "GREEN",
    amber: "YELLOW",
  };

  const [submode, setSubmode] = useState<ChoiceSubmode>("standard");
  const [phase, setPhase] = useState<ChoicePhase>("idle");
  const [trials, setTrials] = useState<ChoiceTrial[]>([]);
  const [targetColor, setTargetColor] = useState<ChoiceColor>("red");
  const [wordColor, setWordColor] = useState<ChoiceColor>("red");
  const [lastTrial, setLastTrial] = useState<ChoiceTrial | null>(null);
  const [personalBest, setPersonalBest] = useState<number | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(false);

  const timersRef = useRef<Set<ReturnType<typeof setTimeout>>>(new Set());
  const rafRef = useRef<number | null>(null);
  const signalAtRef = useRef<number | null>(null);
  const heldRef = useRef<Set<string>>(new Set());
  const soundEnabledRef = useRef(false);
  const surfaceRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
  }, [soundEnabled]);

  useEffect(() => {
    setPersonalBest(loadChoiceBest());
    try {
      setSoundEnabled(localStorage.getItem("rtt_sound") === "1");
    } catch {
      /* Storage optional */
    }
  }, []);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current.clear();
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  useEffect(() => () => clearTimers(), [clearTimers]);

  const schedule = useCallback((fn: () => void, ms: number) => {
    const id = setTimeout(() => {
      timersRef.current.delete(id);
      fn();
    }, ms);
    timersRef.current.add(id);
  }, []);

  const commitTrial = useCallback(
    (trial: ChoiceTrial, currentTrials: ChoiceTrial[]) => {
      clearTimers();
      signalAtRef.current = null;
      const nextTrials = [...currentTrials, trial];
      setTrials(nextTrials);
      setLastTrial(trial);

      if (nextTrials.length >= TOTAL_ROUNDS) {
        const summary = computeChoiceSummary(nextTrials);
        if (summary.avgHitMs !== null) {
          const prev = loadChoiceBest();
          setPersonalBest(saveChoiceBest(summary.avgHitMs));
          if (soundEnabledRef.current) {
            if (prev !== null && summary.avgHitMs < prev) playPbChord();
            else playHitCue();
          }
        }
        setPhase("done");
        return;
      }

      setPhase("feedback");
      schedule(() => {
        // Begin next waiting round automatically
        const ink = COLORS[Math.floor(Math.random() * COLORS.length)];
        let word = ink;
        if (submode === "stroop" && Math.random() < 0.7) {
          const others = COLORS.filter((c) => c !== ink);
          word = others[Math.floor(Math.random() * others.length)];
        }
        setPhase("waiting");
        const delay = 600 + Math.random() * 1000;
        schedule(() => {
          rafRef.current = requestAnimationFrame(() => {
            rafRef.current = null;
            flushSync(() => {
              setTargetColor(ink);
              setWordColor(word);
              setPhase("signal");
            });
            schedule(() => {
              commitTrial(
                {
                  submode,
                  targetColor: ink,
                  wordColor: submode === "stroop" ? word : undefined,
                  congruent: ink === word,
                  outcome: "timeout",
                  timeMs: null,
                },
                nextTrials,
              );
            }, RESPONSE_TIMEOUT_MS);
          });
        }, delay);
      }, 480);
    },
    [clearTimers, schedule, submode],
  );

  const startRound = useCallback(
    (existingTrials: ChoiceTrial[], activeSubmode: ChoiceSubmode) => {
      clearTimers();
      signalAtRef.current = null;
      if (soundEnabledRef.current) warmAudio();
      const ink = COLORS[Math.floor(Math.random() * COLORS.length)];
      let word = ink;
      if (activeSubmode === "stroop" && Math.random() < 0.7) {
        const others = COLORS.filter((c) => c !== ink);
        word = others[Math.floor(Math.random() * others.length)];
      }
      setPhase("waiting");
      const delay = 600 + Math.random() * 1000;
      schedule(() => {
        rafRef.current = requestAnimationFrame(() => {
          rafRef.current = null;
          flushSync(() => {
            setTargetColor(ink);
            setWordColor(word);
            setPhase("signal");
          });
          schedule(() => {
            commitTrial(
              {
                submode: activeSubmode,
                targetColor: ink,
                wordColor: activeSubmode === "stroop" ? word : undefined,
                congruent: ink === word,
                outcome: "timeout",
                timeMs: null,
              },
              existingTrials,
            );
          }, RESPONSE_TIMEOUT_MS);
        });
      }, delay);
    },
    [clearTimers, schedule, commitTrial],
  );

  const startFreshRun = useCallback(
    (nextSubmode: ChoiceSubmode = submode) => {
      clearTimers();
      setSubmode(nextSubmode);
      setTrials([]);
      setLastTrial(null);
      startRound([], nextSubmode);
      surfaceRef.current?.focus({ preventScroll: true });
    },
    [clearTimers, submode, startRound],
  );

  useLayoutEffect(() => {
    if (phase === "signal") {
      signalAtRef.current = performance.now();
    }
  }, [phase]);

  const handleChoice = useCallback(
    (chosen: ChoiceColor, inputKey?: string) => {
      if (inputKey) {
        if (heldRef.current.has(inputKey)) return;
        heldRef.current.add(inputKey);
      }

      if (phase === "waiting") {
        if (soundEnabledRef.current) playEarlyCue();
        triggerHaptic(30);
        commitTrial(
          {
            submode,
            targetColor,
            wordColor: submode === "stroop" ? wordColor : undefined,
            congruent: targetColor === wordColor,
            outcome: "early",
            timeMs: null,
          },
          trials,
        );
        return;
      }

      if (phase === "signal" && signalAtRef.current !== null) {
        const elapsed = Math.max(0, Math.round(performance.now() - signalAtRef.current));
        const correct = chosen === targetColor;
        if (soundEnabledRef.current) {
          if (correct) playHitCue();
          else playEarlyCue();
        }
        triggerHaptic(correct ? 12 : [30, 25, 30]);
        commitTrial(
          {
            submode,
            targetColor,
            wordColor: submode === "stroop" ? wordColor : undefined,
            congruent: targetColor === wordColor,
            outcome: correct ? "hit" : "wrong",
            timeMs: correct ? elapsed : null,
          },
          trials,
        );
      }
    },
    [phase, submode, targetColor, wordColor, trials, commitTrial],
  );

  useEffect(() => {
    const onPointerUp = (e: PointerEvent) => {
      heldRef.current.delete(`pointer:${e.pointerId}`);
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code) heldRef.current.delete(`key:${e.code}`);
      if (e.key) heldRef.current.delete(`key:${e.key}`);
    };
    const abortActive = () => {
      heldRef.current.clear();
      if (phase === "waiting" || phase === "signal" || phase === "feedback") {
        clearTimers();
        signalAtRef.current = null;
        setPhase("interrupted");
      }
    };
    const onVisibility = () => {
      if (document.hidden) abortActive();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
      const activeEl = document.activeElement as HTMLElement | null;
      if (
        activeEl &&
        ["INPUT", "TEXTAREA", "SELECT"].includes(activeEl.tagName)
      ) {
        return;
      }
      if (phase === "waiting" || phase === "signal") {
        const color = keyToColor(e, submode);
        if (color) {
          e.preventDefault();
          handleChoice(color, `key:${e.code || e.key}`);
        }
      }
    };

    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("blur", abortActive);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("blur", abortActive);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [phase, submode, clearTimers, handleChoice]);

  const summary = computeChoiceSummary(trials);
  const nextStep = getSmartNextStep({
    source: "choice",
    avgMs: summary.avgHitMs,
    lang,
  });
  const nextCopy = ui.smartNextReasons[nextStep.reasonKey];

  return (
    <section className="space-y-4">
      {/* Submode switcher + stats */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div role="group" aria-label={tool.navLabel} className="flex flex-wrap gap-2">
          <button
            type="button"
            aria-pressed={submode === "standard"}
            onClick={() => {
              clearTimers();
              setSubmode("standard");
              setTrials([]);
              setLastTrial(null);
              setPhase("idle");
            }}
            className={`rounded-lg px-3 py-1.5 text-xs sm:text-sm font-semibold border transition-colors ${
              submode === "standard"
                ? "bg-slate-900 text-white border-slate-900 dark:bg-emerald-500 dark:text-slate-950 dark:border-emerald-400"
                : "bg-white text-slate-600 border-slate-200 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-300 dark:border-slate-800 dark:hover:bg-slate-800"
            }`}
          >
            {copy.standardLabel}
          </button>
          <button
            type="button"
            aria-pressed={submode === "stroop"}
            onClick={() => {
              clearTimers();
              setSubmode("stroop");
              setTrials([]);
              setLastTrial(null);
              setPhase("idle");
            }}
            className={`rounded-lg px-3 py-1.5 text-xs sm:text-sm font-semibold border transition-colors ${
              submode === "stroop"
                ? "bg-slate-900 text-white border-slate-900 dark:bg-emerald-500 dark:text-slate-950 dark:border-emerald-400"
                : "bg-white text-slate-600 border-slate-200 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-300 dark:border-slate-800 dark:hover:bg-slate-800"
            }`}
          >
            {copy.stroopLabel}
          </button>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
          <span>
            {copy.roundLabel} {Math.min(trials.length + (phase === "feedback" ? 0 : 1), TOTAL_ROUNDS)} / {TOTAL_ROUNDS}
          </span>
          {personalBest !== null && (
            <span className="rounded-md bg-slate-100 dark:bg-slate-800 px-2.5 py-1 font-semibold">
              {copy.bestLabel}: {personalBest} {t.ms}
            </span>
          )}
        </div>
      </div>

      <p className="text-sm text-slate-600 dark:text-slate-300">
        {submode === "stroop" ? copy.stroopHint : copy.standardHint}
      </p>

      {/* Main Interactive Arena */}
      {phase !== "done" && (
        <div
          ref={surfaceRef}
          data-testid="tool-surface"
          data-phase={phase}
          data-submode={submode}
          tabIndex={0}
          className="rounded-2xl border border-slate-800 bg-slate-950 text-white p-5 sm:p-7 shadow-xl space-y-6 focus:outline-none"
        >
          {/* Prompt Display */}
          <div className="min-h-[120px] flex flex-col items-center justify-center text-center rounded-xl bg-slate-900/90 border border-slate-800 p-4">
            {phase === "idle" && (
              <>
                <p className="text-xl sm:text-2xl font-black">{copy.idleTitle}</p>
                <p className="mt-1.5 text-sm text-slate-300">{copy.idleDesc}</p>
                <button
                  type="button"
                  onClick={() => startFreshRun(submode)}
                  className="mt-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-6 py-2.5 text-sm transition-colors"
                >
                  {copy.startButton}
                </button>
              </>
            )}

            {phase === "waiting" && (
              <>
                <p className="text-xl sm:text-2xl font-bold text-slate-200">
                  {copy.waitingTitle}
                </p>
                <p className="mt-1 text-xs sm:text-sm text-slate-400">
                  {copy.waitingDesc}
                </p>
              </>
            )}

            {phase === "signal" && submode === "standard" && (
              <div className="flex flex-col items-center gap-2">
                <div
                  className={`inline-flex items-center gap-2.5 rounded-xl px-5 py-2.5 text-lg sm:text-2xl font-black border ${TILE_META[targetColor].activeClass}`}
                >
                  {renderShapeIcon(targetColor)}
                  <span>{colorNames[targetColor]}</span>
                </div>
                <span className="text-xs text-slate-400">{copy.goDesc}</span>
              </div>
            )}

            {phase === "signal" && submode === "stroop" && (
              <div className="flex flex-col items-center gap-2">
                <span
                  className={`text-4xl sm:text-5xl font-black tracking-wide ${TILE_META[targetColor].textColorClass}`}
                >
                  {colorNames[wordColor]}
                </span>
                <span className="text-xs text-slate-400">{copy.stroopHint}</span>
              </div>
            )}

            {phase === "feedback" && lastTrial && (
              <p
                className={`text-xl sm:text-2xl font-black tabular-nums ${
                  lastTrial.outcome === "hit"
                    ? "text-emerald-400"
                    : "text-amber-400"
                }`}
              >
                {lastTrial.outcome === "hit"
                  ? `${lastTrial.timeMs} ${t.ms}`
                  : lastTrial.outcome === "wrong"
                    ? copy.wrongTitle
                    : lastTrial.outcome === "early"
                      ? copy.earlyTitle
                      : copy.timeoutTitle}
              </p>
            )}

            {phase === "interrupted" && (
              <>
                <p className="text-xl font-black text-amber-300">
                  {copy.interruptedTitle}
                </p>
                <p className="mt-1 text-sm text-slate-300">{copy.interruptedDesc}</p>
                <button
                  type="button"
                  onClick={() => startFreshRun(submode)}
                  className="mt-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-6 py-2.5 text-sm transition-colors"
                >
                  {copy.startButton}
                </button>
              </>
            )}
          </div>

          {/* 4 Color Choice Tiles — zero CSS transition on signal highlight */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {COLORS.map((color) => {
              const meta = TILE_META[color];
              const isTargetHighlight =
                phase === "signal" && submode === "standard" && targetColor === color;
              return (
                <button
                  key={color}
                  type="button"
                  disabled={phase !== "waiting" && phase !== "signal"}
                  onPointerDown={(e) => {
                    if (!e.isPrimary || e.button !== 0) return;
                    e.preventDefault();
                    handleChoice(color, `pointer:${e.pointerId}`);
                  }}
                  className={`rounded-xl border p-4 flex flex-col items-center justify-center gap-2 min-h-[88px] touch-manipulation select-none font-bold ${
                    isTargetHighlight ? meta.activeClass : meta.idleClass
                  } disabled:opacity-60`}
                >
                  <div className="flex items-center gap-2">
                    {renderShapeIcon(color)}
                    <span className="text-base">{colorNames[color]}</span>
                  </div>
                  <span className="text-[11px] opacity-80 font-mono">
                    {submode === "standard" ? meta.dirHint : meta.num}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Results Panel */}
      {phase === "done" && (
        <div
          data-testid="tool-surface"
          className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl overflow-hidden"
        >
          <div className="bg-slate-950 text-white p-6 sm:p-8 text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">
              {submode === "stroop" ? copy.stroopLabel : copy.standardLabel}
            </span>
            <div className="mt-2 text-5xl sm:text-6xl font-black tabular-nums">
              {summary.avgHitMs !== null ? (
                <>
                  {summary.avgHitMs}
                  <span className="ml-1.5 text-2xl font-medium text-emerald-400">{t.ms}</span>
                </>
              ) : (
                `${summary.accuracyPct}%`
              )}
            </div>
            <p className="mt-2 text-sm text-emerald-300 font-semibold">
              {copy.accuracyLabel}: {summary.correct} / {summary.total} ({summary.accuracyPct}%)
            </p>
          </div>

          <div className="grid grid-cols-3 divide-x divide-slate-100 dark:divide-slate-800 border-b border-slate-100 dark:border-slate-800">
            <div className="p-4 text-center">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {copy.bestLabel}
              </p>
              <p className="mt-1 text-xl font-bold tabular-nums text-slate-900 dark:text-white">
                {summary.bestHitMs !== null ? `${summary.bestHitMs} ${t.ms}` : "—"}
              </p>
            </div>
            <div className="p-4 text-center">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {copy.wrongLabel}
              </p>
              <p className="mt-1 text-xl font-bold tabular-nums text-slate-900 dark:text-white">
                {summary.wrong + summary.timeout}
              </p>
            </div>
            <div className="p-4 text-center">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {copy.earlyLabel}
              </p>
              <p className="mt-1 text-xl font-bold tabular-nums text-slate-900 dark:text-white">
                {summary.early}
              </p>
            </div>
          </div>

          {submode === "stroop" && (
            <div className="grid grid-cols-3 divide-x divide-slate-100 dark:divide-slate-800 bg-slate-50/70 dark:bg-slate-800/40 border-b border-slate-100 dark:border-slate-800">
              <div className="p-3.5 text-center">
                <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  {copy.congruentLabel}
                </p>
                <p className="mt-1 font-bold tabular-nums text-slate-900 dark:text-white">
                  {summary.congruentAvgMs !== null ? `${summary.congruentAvgMs} ${t.ms}` : "—"}
                </p>
              </div>
              <div className="p-3.5 text-center">
                <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  {copy.incongruentLabel}
                </p>
                <p className="mt-1 font-bold tabular-nums text-slate-900 dark:text-white">
                  {summary.incongruentAvgMs !== null
                    ? `${summary.incongruentAvgMs} ${t.ms}`
                    : "—"}
                </p>
              </div>
              <div className="p-3.5 text-center">
                <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  {copy.interferenceLabel}
                </p>
                <p className="mt-1 font-bold tabular-nums text-emerald-700 dark:text-emerald-400">
                  {summary.interferenceMs !== null
                    ? `${summary.interferenceMs >= 0 ? "+" : ""}${summary.interferenceMs} ${t.ms}`
                    : "—"}
                </p>
              </div>
            </div>
          )}

          <div className="p-5 sm:p-6 space-y-4">
            <button
              type="button"
              onClick={() => startFreshRun(submode)}
              className="w-full rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white py-3.5 px-5 font-bold transition-colors"
            >
              {copy.playAgainButton}
            </button>

            <ToolShareBar
              lang={lang}
              t={t}
              toolSlug="/choice-reaction-time-test"
              cardTitle={tool.navLabel}
              heroValue={
                summary.avgHitMs !== null
                  ? String(summary.avgHitMs)
                  : `${summary.accuracyPct}%`
              }
              heroUnit={summary.avgHitMs !== null ? t.ms : ""}
              badgeText={`${copy.accuracyLabel}: ${summary.correct}/${summary.total} (${summary.accuracyPct}%)`}
              heroMsForPhysics={summary.avgHitMs}
              stats={[
                {
                  label: copy.bestLabel,
                  value: summary.bestHitMs !== null ? `${summary.bestHitMs} ${t.ms}` : "—",
                },
                {
                  label: copy.accuracyLabel || "Accuracy",
                  value: `${summary.accuracyPct}%`,
                },
                {
                  label:
                    submode === "stroop"
                      ? copy.interferenceLabel || "Stroop"
                      : copy.wrongLabel || "Errors",
                  value:
                    submode === "stroop" && summary.interferenceMs !== null
                      ? `${summary.interferenceMs >= 0 ? "+" : ""}${summary.interferenceMs} ${t.ms}`
                      : String(summary.wrong + summary.early + summary.timeout),
                },
              ]}
              emojiInput={{
                mode: submode === "stroop" ? "stroop" : "choice",
                avgMs: summary.avgHitMs,
                bestMs: summary.bestHitMs,
                accuracyPct: summary.accuracyPct,
                correctCount: summary.correct,
                totalCount: summary.total,
                times: trials.slice(0, 5).map((tr) => tr.timeMs),
              }}
              tweetText={`I scored ${summary.correct}/${summary.total} (${summary.avgHitMs ?? "—"} ms) on the ${submode === "stroop" ? "Stroop" : "4-Choice"} Reaction Test!`}
              filenameSlug={`${submode}-reaction-${summary.avgHitMs ?? summary.accuracyPct}`}
            />

            <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  {ui.smartNextLabel}
                </p>
                <p className="text-sm text-slate-700 dark:text-slate-200 mt-0.5">
                  {nextCopy.title}
                </p>
              </div>
              <Link
                href={getLangPath(lang, nextStep.targetPath)}
                className="shrink-0 rounded-lg bg-slate-900 dark:bg-emerald-500 text-white dark:text-slate-950 px-4 py-2 text-xs sm:text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                {nextCopy.cta}
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
