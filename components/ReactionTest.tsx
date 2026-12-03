"use client";

import { useState, useEffect, useLayoutEffect, useRef, useCallback } from "react";
import { flushSync } from "react-dom";
import { Translations } from "@/lib/translations";
import {
  getReactionCategory,
  saveSession,
  loadHistory,
  clearHistory,
  TOTAL_ROUNDS,
  TestSession,
  TestRound,
} from "@/lib/stats";
import { Lang } from "@/lib/i18n";
import { InputKind } from "@/lib/challenge/rules";
import { ModeUiStrings } from "@/lib/modes/types";
import { loadAutoNext, saveAutoNext } from "@/lib/modes/storage";
import {
  playEarlyCue,
  playHitCue,
  playPbChord,
  playTestBeep,
  triggerHaptic,
  warmAudio,
} from "@/lib/modes/audio";
import { estimateRefreshRate, RefreshRateEstimate } from "@/lib/modes/refreshRate";
import ResultsPanel from "./ResultsPanel";
import HistoryChart from "./HistoryChart";

type TestPhase =
  | "idle"
  | "waiting"
  | "go"
  | "tooSoon"
  | "interrupted"
  | "result"
  | "done";

interface ReactionTestProps {
  t: Translations;
  lang: Lang;
  modeUi: ModeUiStrings;
}

const SOUND_STORAGE_KEY = "rtt_sound";

function deriveInputKind(kinds: Exclude<InputKind, "mixed">[]): InputKind {
  if (kinds.length === 0) return "mixed";
  const first = kinds[0];
  return kinds.every((k) => k === first) ? first : "mixed";
}

export default function ReactionTest({ t, lang, modeUi }: ReactionTestProps) {
  const [phase, setPhase] = useState<TestPhase>("idle");
  const [rounds, setRounds] = useState<TestRound[]>([]);
  const [inputKinds, setInputKinds] = useState<Exclude<InputKind, "mixed">[]>([]);
  const [earlyCount, setEarlyCount] = useState(0);
  const [lastTime, setLastTime] = useState<number | null>(null);
  const [history, setHistory] = useState<TestSession[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const [previousBestAvg, setPreviousBestAvg] = useState<number | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [autoNext, setAutoNext] = useState(false);
  const [refreshInfo, setRefreshInfo] = useState<RefreshRateEstimate | null>(null);

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const autoNextTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const rafRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);
  const testAreaRef = useRef<HTMLDivElement>(null);
  const nextRoundRef = useRef<HTMLButtonElement>(null);
  const restoreFocusRef = useRef(false);
  const heldRef = useRef<Set<string>>(new Set());
  const soundEnabledRef = useRef(false);

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
  }, [soundEnabled]);

  useEffect(() => {
    const h = loadHistory();
    setHistory(h);
    if (h.length > 0) setShowHistory(true);
    setAutoNext(loadAutoNext());
    try {
      setSoundEnabled(localStorage.getItem(SOUND_STORAGE_KEY) === "1");
    } catch {
      /* Storage is optional. */
    }
    return estimateRefreshRate(setRefreshInfo);
  }, []);

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    soundEnabledRef.current = next;
    try {
      localStorage.setItem(SOUND_STORAGE_KEY, next ? "1" : "0");
    } catch {
      /* Storage is optional. */
    }
    if (next) {
      warmAudio();
      playTestBeep();
    }
  };

  const toggleAutoNext = () => {
    const next = !autoNext;
    setAutoNext(next);
    saveAutoNext(next);
  };

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (autoNextTimerRef.current) {
      clearTimeout(autoNextTimerRef.current);
      autoNextTimerRef.current = null;
    }
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const startWaiting = useCallback(() => {
    startTimeRef.current = null;
    if (soundEnabledRef.current) warmAudio();
    setPhase("waiting");
    clearTimer();
    const delay = 1000 + Math.random() * 4000; // 1–5s random delay
    timerRef.current = setTimeout(() => {
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null;
        flushSync(() => setPhase("go"));
        if (soundEnabledRef.current) playTestBeep();
      });
    }, delay);
  }, [clearTimer]);

  const handleTrigger = useCallback(
    (inputKey?: string, kind: Exclude<InputKind, "mixed"> = "mouse") => {
      if (inputKey) {
        if (heldRef.current.has(inputKey)) return;
        heldRef.current.add(inputKey);
      }

      if (phase === "idle") {
        startWaiting();
        return;
      }

      if (phase === "waiting") {
        clearTimer();
        setEarlyCount((c) => c + 1);
        if (soundEnabledRef.current) playEarlyCue();
        triggerHaptic([35, 30, 35]);
        setPhase("tooSoon");
        return;
      }

      if (phase === "go" && startTimeRef.current !== null) {
        const elapsed = Math.round(performance.now() - startTimeRef.current);
        setLastTime(elapsed);
        const newRounds = [...rounds, { time: elapsed, timestamp: Date.now() }];
        const nextKinds = [...inputKinds, kind];
        setRounds(newRounds);
        setInputKinds(nextKinds);
        triggerHaptic(12);

        if (newRounds.length >= TOTAL_ROUNDS) {
          const avg = Math.round(
            newRounds.reduce((s, r) => s + r.time, 0) / newRounds.length,
          );
          const best = Math.min(...newRounds.map((r) => r.time));
          const prior = loadHistory();
          const prevBest =
            prior.length > 0 ? Math.min(...prior.map((s) => s.average)) : null;
          setPreviousBestAvg(prevBest);
          const session: TestSession = {
            rounds: newRounds,
            average: avg,
            best,
            date: Date.now(),
          };
          saveSession(session);
          setHistory(loadHistory());
          setShowHistory(true);
          if (soundEnabledRef.current) {
            if (prevBest !== null && avg < prevBest) playPbChord();
            else playHitCue();
          }
          setPhase("done");
        } else {
          if (soundEnabledRef.current) playHitCue();
          setPhase("result");
        }
        return;
      }

      if (phase === "result" || phase === "tooSoon" || phase === "interrupted") {
        startWaiting();
        return;
      }
    },
    [phase, rounds, inputKinds, startWaiting, clearTimer],
  );

  // Auto-Next timer when viewing single-round result
  useEffect(() => {
    if (phase === "result" && autoNext && rounds.length < TOTAL_ROUNDS) {
      autoNextTimerRef.current = setTimeout(() => {
        autoNextTimerRef.current = null;
        startWaiting();
      }, 900);
      return () => {
        if (autoNextTimerRef.current) {
          clearTimeout(autoNextTimerRef.current);
          autoNextTimerRef.current = null;
        }
      };
    }
  }, [phase, autoNext, rounds.length, startWaiting]);

  const resetTest = useCallback(() => {
    clearTimer();
    restoreFocusRef.current = true;
    setPhase("idle");
    setRounds([]);
    setInputKinds([]);
    setEarlyCount(0);
    setLastTime(null);
    setPreviousBestAvg(null);
  }, [clearTimer]);

  // Release guard + blur/visibility protection + global Space shortcut
  useEffect(() => {
    const onPointerUp = (event: PointerEvent) => {
      heldRef.current.delete(`pointer:${event.pointerId}`);
    };
    const onKeyUp = (event: KeyboardEvent) => {
      if (event.code) heldRef.current.delete(`key:${event.code}`);
      if (event.key) heldRef.current.delete(`key:${event.key}`);
    };
    const abortActive = () => {
      heldRef.current.clear();
      if (phase === "waiting" || phase === "go") {
        clearTimer();
        startTimeRef.current = null;
        setPhase("interrupted");
      }
    };
    const onVisibility = () => {
      if (document.hidden) abortActive();
    };
    const onGlobalKeyDown = (event: KeyboardEvent) => {
      if (
        event.code !== "Space" ||
        event.repeat ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        event.shiftKey
      ) {
        return;
      }
      const activeEl = document.activeElement as HTMLElement | null;
      if (activeEl === testAreaRef.current) return;
      if (
        activeEl &&
        (["INPUT", "TEXTAREA", "SELECT", "BUTTON", "A", "SUMMARY", "DETAILS"].includes(
          activeEl.tagName,
        ) ||
          activeEl.isContentEditable)
      ) {
        return;
      }
      if (["idle", "waiting", "go", "tooSoon", "interrupted"].includes(phase)) {
        event.preventDefault();
        handleTrigger("key:Space", "keyboard");
      }
    };

    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("blur", abortActive);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("keydown", onGlobalKeyDown);

    return () => {
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("blur", abortActive);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("keydown", onGlobalKeyDown);
    };
  }, [phase, clearTimer, handleTrigger]);

  useEffect(() => {
    return () => clearTimer();
  }, [clearTimer]);

  // Start at the DOM commit before paint. This is a browser estimate;
  // it cannot observe when the display physically emits the green frame.
  useLayoutEffect(() => {
    if (phase === "go") startTimeRef.current = performance.now();
    if (phase === "waiting") testAreaRef.current?.focus({ preventScroll: true });
    if (phase === "result") nextRoundRef.current?.focus({ preventScroll: true });
    if (phase === "idle" && restoreFocusRef.current) {
      testAreaRef.current?.focus({ preventScroll: true });
      restoreFocusRef.current = false;
    }
  }, [phase]);

  const avg =
    rounds.length > 0
      ? Math.round(rounds.reduce((s, r) => s + r.time, 0) / rounds.length)
      : null;
  const best = rounds.length > 0 ? Math.min(...rounds.map((r) => r.time)) : null;
  const category = avg !== null ? getReactionCategory(avg) : null;

  const surfaceStyle: Record<TestPhase, string> = {
    idle: "bg-slate-900 text-white border border-slate-800 shadow-2xl",
    waiting: "bg-rose-600 text-white border border-rose-500 shadow-2xl",
    go: "bg-emerald-500 text-slate-950 border border-emerald-400 shadow-2xl",
    tooSoon: "bg-amber-400 text-slate-950 border border-amber-300 shadow-2xl",
    interrupted: "bg-slate-800 text-white border border-slate-700 shadow-2xl",
    result: "bg-slate-100 text-slate-900",
    done: "bg-slate-100 text-slate-900",
  };

  const getCategoryLabel = () => {
    if (!category) return "";
    const map: Record<string, string> = {
      lightning: t.catLightning,
      fast: t.catFast,
      average: t.catAverage,
      slow: t.catSlow,
      verySlow: t.catVerySlow,
    };
    return map[category] || "";
  };

  const getCategoryDesc = () => {
    if (!category) return "";
    const map: Record<string, string> = {
      lightning: t.catLightningDesc,
      fast: t.catFastDesc,
      average: t.catAverageDesc,
      slow: t.catSlowDesc,
      verySlow: t.catVerySlowDesc,
    };
    return map[category] || "";
  };

  const liveAnnouncement =
    phase === "waiting"
      ? t.testReady
      : phase === "go"
        ? t.clickNow
        : phase === "tooSoon"
          ? t.tooSoonMessage
          : phase === "interrupted"
            ? t.tryAgain
            : "";

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="sr-only" aria-live="assertive" aria-atomic="true">
        {liveAnnouncement}
      </div>

      {/* Top status bar: Round progress + Refresh rate + Auto-Next + Sound toggle */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3 min-h-[28px]">
        <div className="flex items-center gap-2">
          {phase !== "idle" && phase !== "done" ? (
            <>
              <div className="flex items-center gap-1.5">
                {Array.from({ length: TOTAL_ROUNDS }).map((_, i) => (
                  <div
                    key={i}
                    className={`w-2.5 h-2.5 rounded-full ${
                      i < rounds.length
                        ? "bg-emerald-500"
                        : i === rounds.length
                          ? "bg-slate-900 dark:bg-white ring-2 ring-emerald-500/40"
                          : "bg-slate-300 dark:bg-slate-700"
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums ml-1">
                {Math.min(rounds.length + (phase === "result" ? 0 : 1), TOTAL_ROUNDS)} / {TOTAL_ROUNDS}
              </span>
            </>
          ) : (
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {TOTAL_ROUNDS} {t.attempts} · {t.ms}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {refreshInfo && (
            <span className="hidden sm:inline-block rounded-md bg-slate-100 dark:bg-slate-800/80 px-2 py-1 text-[11px] font-medium text-slate-500 dark:text-slate-400 tabular-nums">
              {modeUi.estRefreshRate
                .replace("{hz}", String(refreshInfo.hz))
                .replace("{frameMs}", String(refreshInfo.frameMs))}
            </span>
          )}

          <button
            type="button"
            onClick={toggleAutoNext}
            aria-pressed={autoNext}
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
              autoNext
                ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30"
                : "text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800"
            }`}
          >
            <span>{autoNext ? modeUi.autoNextOn : modeUi.autoNext}</span>
          </button>

          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={soundEnabled}
            aria-label={soundEnabled ? modeUi.soundOff : modeUi.soundOn}
            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors"
          >
            {soundEnabled ? (
              <svg aria-hidden="true" className="w-3.5 h-3.5 text-emerald-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
              </svg>
            ) : (
              <svg aria-hidden="true" className="w-3.5 h-3.5 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <line x1="23" y1="9" x2="17" y2="15" />
                <line x1="17" y1="9" x2="23" y2="15" />
              </svg>
            )}
            <span>{soundEnabled ? modeUi.soundOn : modeUi.soundOff}</span>
          </button>
        </div>
      </div>

      {/* Main test area — NO CSS transition duration so signal changes in 1 frame */}
      {phase !== "result" && phase !== "done" && (
        <div
          ref={testAreaRef}
          onPointerDown={(event) => {
            if (!event.isPrimary || event.button !== 0) return;
            event.preventDefault();
            testAreaRef.current?.focus({ preventScroll: true });
            const kind =
              event.pointerType === "touch"
                ? "touch"
                : event.pointerType === "pen"
                  ? "pen"
                  : "mouse";
            handleTrigger(`pointer:${event.pointerId}`, kind);
          }}
          onKeyDown={(event) => {
            if (event.key === " " || event.key === "Enter") {
              event.preventDefault();
              if (!event.repeat) {
                handleTrigger(`key:${event.code || event.key}`, "keyboard");
              }
            }
          }}
          tabIndex={0}
          data-phase={phase}
          className={`
            relative w-full rounded-2xl cursor-pointer select-none touch-manipulation overflow-hidden
            flex flex-col items-center justify-center
            min-h-[290px] sm:min-h-[340px]
            ${surfaceStyle[phase]}
          `}
          role="button"
          aria-label={t.siteTitle}
        >
          {phase === "idle" && (
            <>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.16),transparent_65%)]"
              />
              <div className="relative text-center px-6 py-8">
                <div className="mx-auto mb-5 w-14 h-14 rounded-2xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center text-emerald-400">
                  <svg aria-hidden="true" className="w-7 h-7" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M13.5 2.5L4.5 13.5H11.5L10.5 21.5L19.5 10.5H12.5L13.5 2.5Z"
                      fill="currentColor"
                    />
                  </svg>
                </div>
                <p className="text-2xl sm:text-3xl font-black tracking-tight text-white mb-3">
                  {t.clickToStart}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-slate-300">
                  <span className="rounded-md border border-slate-700 bg-slate-800/80 px-2.5 py-1">
                    Click
                  </span>
                  <span className="rounded-md border border-slate-700 bg-slate-800/80 px-2.5 py-1">
                    Tap
                  </span>
                  <kbd className="rounded-md border border-slate-700 bg-slate-800/80 px-2.5 py-1 font-sans">
                    Space
                  </kbd>
                </div>
              </div>
            </>
          )}

          {phase === "waiting" && (
            <div className="text-center px-6 py-8">
              <div className="mx-auto mb-4 w-14 h-14 rounded-full bg-white/15 flex items-center justify-center animate-pulse">
                <span className="w-4 h-4 rounded-full bg-white" />
              </div>
              <p className="text-2xl sm:text-3xl font-black tracking-tight">{t.testReady}</p>
            </div>
          )}

          {phase === "go" && (
            <div className="text-center px-6 py-8">
              <div className="mx-auto mb-3 w-14 h-14 rounded-2xl bg-slate-950/15 flex items-center justify-center">
                <svg aria-hidden="true" className="w-8 h-8" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M13.5 2.5L4.5 13.5H11.5L10.5 21.5L19.5 10.5H12.5L13.5 2.5Z"
                    fill="currentColor"
                  />
                </svg>
              </div>
              <p className="text-4xl sm:text-5xl font-black tracking-tight">
                {t.clickNow}
              </p>
            </div>
          )}

          {phase === "tooSoon" && (
            <div className="text-center px-6 py-8">
              <div className="mx-auto mb-4 w-14 h-14 rounded-2xl bg-slate-950/10 flex items-center justify-center">
                <svg aria-hidden="true" className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                  <line x1="12" y1="9" x2="12" y2="13" />
                  <line x1="12" y1="17" x2="12.01" y2="17" />
                </svg>
              </div>
              <p className="text-2xl font-black">{t.tooSoonMessage}</p>
              <p className="mt-3 text-sm font-semibold opacity-80">{t.tryAgain}</p>
            </div>
          )}

          {phase === "interrupted" && (
            <div className="text-center px-6 py-8">
              <div className="mx-auto mb-4 w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center">
                <svg aria-hidden="true" className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                  <rect x="6" y="4" width="4" height="16" rx="1" />
                  <rect x="14" y="4" width="4" height="16" rx="1" />
                </svg>
              </div>
              <p className="text-2xl font-black">{t.tryAgain}</p>
              <p className="mt-2 text-sm text-slate-300">
                {t.round} {rounds.length + 1} / {TOTAL_ROUNDS}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Single round result */}
      {phase === "result" && lastTime !== null && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl p-8 text-center min-h-[290px] sm:min-h-[340px] flex flex-col items-center justify-center">
          <p className="text-slate-500 dark:text-slate-400 mb-2 text-xs font-semibold uppercase tracking-widest">
            {t.round} {rounds.length} / {TOTAL_ROUNDS}
          </p>
          <div className="text-6xl sm:text-7xl font-black text-slate-900 dark:text-white tracking-tight tabular-nums mb-1">
            {lastTime}
            <span className="text-2xl font-medium text-emerald-500 ml-1.5">
              {t.ms}
            </span>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">{t.yourTime}</p>
          {autoNext ? (
            <div className="space-y-3">
              <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                {modeUi.autoNextCountdown}
              </p>
              <button
                ref={nextRoundRef}
                type="button"
                onClick={() => handleTrigger(undefined, "mouse")}
                className="bg-slate-900 dark:bg-emerald-500 text-white dark:text-slate-950 px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-slate-700 dark:hover:bg-emerald-400 transition-colors shadow-sm"
              >
                {t.nextRound} ({rounds.length + 1}/{TOTAL_ROUNDS})
              </button>
            </div>
          ) : (
            rounds.length < TOTAL_ROUNDS && (
              <button
                ref={nextRoundRef}
                type="button"
                onClick={() => handleTrigger(undefined, "mouse")}
                onKeyDown={(event) => {
                  if (event.key === " " || event.key === "Enter") {
                    event.preventDefault();
                    if (!event.repeat) {
                      handleTrigger(`key:${event.code || event.key}`, "keyboard");
                    }
                  }
                }}
                onKeyUp={(event) => {
                  if (event.key === " " || event.key === "Enter") event.preventDefault();
                }}
                className="bg-slate-900 dark:bg-emerald-500 text-white dark:text-slate-950 px-8 py-3.5 rounded-xl font-bold hover:bg-slate-700 dark:hover:bg-emerald-400 transition-colors shadow-sm"
              >
                {t.nextRound} ({rounds.length + 1}/{TOTAL_ROUNDS})
              </button>
            )
          )}
        </div>
      )}

      {/* Final results */}
      {phase === "done" && avg !== null && best !== null && (
        <ResultsPanel
          t={t}
          lang={lang}
          modeUi={modeUi}
          rounds={rounds}
          avg={avg}
          best={best}
          inputKind={deriveInputKind(inputKinds)}
          hadEarly={earlyCount > 0}
          previousBestAvg={previousBestAvg}
          categoryLabel={getCategoryLabel()}
          categoryDesc={getCategoryDesc()}
          onPlayAgain={resetTest}
        />
      )}

      {/* History section */}
      {(phase === "idle" || phase === "done") && (
        <div className="mt-8">
          <div className="flex items-center justify-between mb-3">
            <button
              type="button"
              onClick={() => setShowHistory((s) => !s)}
              aria-expanded={showHistory}
              className="min-h-8 text-slate-600 dark:text-slate-300 font-semibold flex items-center gap-2 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              <span>{t.history}</span>
              <svg
                aria-hidden="true"
                className={`w-3.5 h-3.5 transition-transform ${showHistory ? "rotate-180" : ""}`}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
            {history.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  clearHistory();
                  setHistory([]);
                }}
                className="min-h-8 px-2 text-xs font-medium text-rose-600 dark:text-rose-400 hover:text-rose-700 dark:hover:text-rose-300 transition-colors"
              >
                {t.clearHistory}
              </button>
            )}
          </div>
          {showHistory && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl shadow-sm p-4 sm:p-5">
              {history.length === 0 ? (
                <p className="text-slate-500 dark:text-slate-400 text-sm text-center py-4">
                  {t.noHistory}
                </p>
              ) : (
                <HistoryChart history={history} t={t} />
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
