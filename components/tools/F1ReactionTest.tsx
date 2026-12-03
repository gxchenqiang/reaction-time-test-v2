"use client";

import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Lang, getLangPath } from "@/lib/i18n";
import { Translations } from "@/lib/translations";
import { getToolData, modeBundle } from "@/lib/modes/registry";
import {
  computeF1Summary,
  f1DistanceAt300Kmh,
  formatPhysicalComparison,
  getSmartNextStep,
} from "@/lib/modes/metrics";
import { loadF1Best, saveF1Best } from "@/lib/modes/storage";
import {
  playEarlyCue,
  playF1LightBeep,
  playHitCue,
  playPbChord,
  triggerHaptic,
  warmAudio,
} from "@/lib/modes/audio";
import { estimateRefreshRate, RefreshRateEstimate } from "@/lib/modes/refreshRate";
import ToolShareBar from "./ToolShareBar";

type F1Mode = "single" | "series";
type F1Phase =
  | "idle"
  | "lights"
  | "hold"
  | "go"
  | "jumpStart"
  | "roundResult"
  | "interrupted"
  | "done";

const TOTAL_LIGHTS = 5;
const SERIES_ROUNDS = 5;
const SOUND_STORAGE_KEY = "rtt_sound";

export default function F1ReactionTest({
  lang,
  t,
}: {
  lang: Lang;
  t: Translations;
}) {
  const tool = getToolData(lang, "/f1-reaction-time-test");
  const copy = tool.interactive;
  const { ui } = modeBundle(lang);

  const [f1Mode, setF1Mode] = useState<F1Mode>("series");
  const [phase, setPhase] = useState<F1Phase>("idle");
  const [litCount, setLitCount] = useState(0);
  const [records, setRecords] = useState<number[]>([]);
  const [jumpStarts, setJumpStarts] = useState(0);
  const [lastTime, setLastTime] = useState<number | null>(null);
  const [personalBest, setPersonalBest] = useState<number | null>(null);
  const [prevBestSnapshot, setPrevBestSnapshot] = useState<number | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [refreshInfo, setRefreshInfo] = useState<RefreshRateEstimate | null>(null);

  const timersRef = useRef<Set<ReturnType<typeof setTimeout>>>(new Set());
  const rafRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);
  const surfaceRef = useRef<HTMLDivElement>(null);
  const heldRef = useRef<Set<string>>(new Set());
  const soundEnabledRef = useRef(false);

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
  }, [soundEnabled]);

  useEffect(() => {
    setPersonalBest(loadF1Best());
    try {
      setSoundEnabled(localStorage.getItem(SOUND_STORAGE_KEY) === "1");
    } catch {
      /* Storage optional */
    }
    return estimateRefreshRate(setRefreshInfo);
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

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    soundEnabledRef.current = next;
    try {
      localStorage.setItem(SOUND_STORAGE_KEY, next ? "1" : "0");
    } catch {
      /* Storage optional */
    }
    if (next) {
      warmAudio();
      playF1LightBeep(4);
    }
  };

  const targetCount = f1Mode === "single" ? 1 : SERIES_ROUNDS;

  const beginLightSequence = useCallback(() => {
    clearTimers();
    startTimeRef.current = null;
    if (soundEnabledRef.current) warmAudio();
    setLitCount(1);
    setPhase("lights");
    if (soundEnabledRef.current) playF1LightBeep(0);

    for (let step = 2; step <= TOTAL_LIGHTS; step++) {
      schedule(() => {
        setLitCount(step);
        if (soundEnabledRef.current) playF1LightBeep(step - 1);
        if (step === TOTAL_LIGHTS) {
          setPhase("hold");
          const holdDelay = 200 + Math.random() * 2800;
          schedule(() => {
            rafRef.current = requestAnimationFrame(() => {
              rafRef.current = null;
              flushSync(() => {
                setLitCount(0);
                setPhase("go");
              });
            });
          }, holdDelay);
        }
      }, (step - 1) * 1000);
    }
  }, [clearTimers, schedule]);

  const resetAll = useCallback(
    (nextMode?: F1Mode) => {
      clearTimers();
      startTimeRef.current = null;
      if (nextMode) setF1Mode(nextMode);
      setLitCount(0);
      setRecords([]);
      setJumpStarts(0);
      setLastTime(null);
      setPrevBestSnapshot(loadF1Best());
      setPhase("idle");
    },
    [clearTimers],
  );

  useLayoutEffect(() => {
    if (phase === "go") {
      startTimeRef.current = performance.now();
    }
    if (phase === "lights" || phase === "hold") {
      surfaceRef.current?.focus({ preventScroll: true });
    }
  }, [phase]);

  const handleAction = useCallback(
    (inputKey?: string) => {
      if (inputKey) {
        if (heldRef.current.has(inputKey)) return;
        heldRef.current.add(inputKey);
      }

      if (phase === "idle") {
        setPrevBestSnapshot(loadF1Best());
        beginLightSequence();
        return;
      }

      if (phase === "lights" || phase === "hold") {
        clearTimers();
        startTimeRef.current = null;
        setLitCount(0);
        setJumpStarts((j) => j + 1);
        if (soundEnabledRef.current) playEarlyCue();
        triggerHaptic([35, 30, 35]);
        setPhase("jumpStart");
        return;
      }

      if (phase === "go" && startTimeRef.current !== null) {
        const elapsed = Math.max(0, Math.round(performance.now() - startTimeRef.current));
        startTimeRef.current = null;
        const nextRecords = [...records, elapsed];
        setLastTime(elapsed);
        setRecords(nextRecords);
        triggerHaptic(14);

        if (nextRecords.length >= targetCount) {
          const avg = Math.round(
            nextRecords.reduce((s, v) => s + v, 0) / nextRecords.length,
          );
          const currentBest = loadF1Best();
          const updatedBest = saveF1Best(avg);
          setPersonalBest(updatedBest);
          const beatPb = currentBest !== null && avg < currentBest;
          if (soundEnabledRef.current) {
            if (beatPb) playPbChord();
            else playHitCue();
          }
          setPhase("done");
        } else {
          if (soundEnabledRef.current) playHitCue();
          setPhase("roundResult");
        }
        return;
      }

      if (
        phase === "jumpStart" ||
        phase === "interrupted" ||
        phase === "roundResult"
      ) {
        beginLightSequence();
      }
    },
    [phase, records, targetCount, beginLightSequence, clearTimers],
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
      if (phase === "lights" || phase === "hold" || phase === "go") {
        clearTimers();
        startTimeRef.current = null;
        setLitCount(0);
        setPhase("interrupted");
      }
    };
    const onVisibility = () => {
      if (document.hidden) abortActive();
    };
    const onGlobalKeyDown = (e: KeyboardEvent) => {
      if (
        e.code !== "Space" ||
        e.repeat ||
        e.metaKey ||
        e.ctrlKey ||
        e.altKey ||
        e.shiftKey
      ) {
        return;
      }
      const activeEl = document.activeElement as HTMLElement | null;
      if (activeEl === surfaceRef.current) return;
      if (
        activeEl &&
        (["INPUT", "TEXTAREA", "SELECT", "BUTTON", "A", "SUMMARY", "DETAILS"].includes(
          activeEl.tagName,
        ) ||
          activeEl.isContentEditable)
      ) {
        return;
      }
      if (
        ["idle", "lights", "hold", "go", "jumpStart", "interrupted", "roundResult"].includes(
          phase,
        )
      ) {
        e.preventDefault();
        handleAction("key:Space");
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
  }, [phase, clearTimers, handleAction]);

  const summary = computeF1Summary(records, jumpStarts);
  const isNewPb =
    phase === "done" &&
    summary.avgMs !== null &&
    prevBestSnapshot !== null &&
    summary.avgMs < prevBestSnapshot;
  const pbGap =
    phase === "done" &&
    summary.avgMs !== null &&
    prevBestSnapshot !== null &&
    summary.avgMs >= prevBestSnapshot
      ? summary.avgMs - prevBestSnapshot
      : null;

  const nextStep = getSmartNextStep({
    source: "f1",
    avgMs: summary.avgMs,
    lang,
  });
  const nextCopy = ui.smartNextReasons[nextStep.reasonKey];

  return (
    <section className="space-y-4">
      {/* Top toolbar: Mode switcher + Sound + PB / Refresh Rate */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div role="group" aria-label={tool.navLabel} className="flex items-center gap-2">
          <button
            type="button"
            aria-pressed={f1Mode === "single"}
            onClick={() => resetAll("single")}
            className={`rounded-lg px-3 py-1.5 text-xs sm:text-sm font-semibold border transition-colors ${
              f1Mode === "single"
                ? "bg-slate-900 text-white border-slate-900 dark:bg-emerald-500 dark:text-slate-950 dark:border-emerald-400"
                : "bg-white text-slate-600 border-slate-200 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-300 dark:border-slate-800 dark:hover:bg-slate-800"
            }`}
          >
            {copy.modeSingle}
          </button>
          <button
            type="button"
            aria-pressed={f1Mode === "series"}
            onClick={() => resetAll("series")}
            className={`rounded-lg px-3 py-1.5 text-xs sm:text-sm font-semibold border transition-colors ${
              f1Mode === "series"
                ? "bg-slate-900 text-white border-slate-900 dark:bg-emerald-500 dark:text-slate-950 dark:border-emerald-400"
                : "bg-white text-slate-600 border-slate-200 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-300 dark:border-slate-800 dark:hover:bg-slate-800"
            }`}
          >
            {copy.modeSeries}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          {personalBest !== null && (
            <span className="rounded-md bg-slate-100 dark:bg-slate-800 px-2.5 py-1 font-semibold tabular-nums">
              {copy.bestLabel}: {personalBest} {t.ms}
            </span>
          )}
          {refreshInfo && (
            <span className="hidden sm:inline-block rounded-md bg-slate-100 dark:bg-slate-800 px-2.5 py-1 tabular-nums">
              {ui.estRefreshRate
                .replace("{hz}", String(refreshInfo.hz))
                .replace("{frameMs}", String(refreshInfo.frameMs))}
            </span>
          )}
          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={soundEnabled}
            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors"
          >
            <span>{soundEnabled ? ui.soundOn : ui.soundOff}</span>
          </button>
        </div>
      </div>

      {/* Interactive Gantry Surface — zero CSS transition duration on lights */}
      {phase !== "done" && (
        <div
          ref={surfaceRef}
          data-testid="tool-surface"
          data-phase={phase}
          role="button"
          tabIndex={0}
          aria-label={tool.h1}
          onPointerDown={(e) => {
            if (!e.isPrimary || e.button !== 0) return;
            e.preventDefault();
            surfaceRef.current?.focus({ preventScroll: true });
            handleAction(`pointer:${e.pointerId}`);
          }}
          onKeyDown={(e) => {
            if (e.key === " " || e.key === "Enter") {
              e.preventDefault();
              if (!e.repeat) handleAction(`key:${e.code || e.key}`);
            }
          }}
          className={`relative w-full min-h-[320px] rounded-2xl cursor-pointer select-none touch-manipulation p-6 sm:p-8 flex flex-col items-center justify-between shadow-xl border ${
            phase === "go"
              ? "bg-emerald-500 text-slate-950 border-emerald-400"
              : phase === "jumpStart"
                ? "bg-amber-400 text-slate-950 border-amber-300"
                : "bg-slate-950 text-white border-slate-800"
          }`}
        >
          {/* Round / Jump-start status row */}
          <div className="w-full flex items-center justify-between text-xs font-semibold opacity-80 tabular-nums">
            <span>
              {copy.roundLabel} {Math.min(records.length + (phase === "roundResult" ? 0 : 1), targetCount)} / {targetCount}
            </span>
            <span>
              {copy.jumpStartsLabel}: {jumpStarts}
            </span>
          </div>

          {/* 5-Column F1 Starting Lights Gantry */}
          <div
            aria-hidden="true"
            className="my-5 flex items-center justify-center gap-2.5 sm:gap-4 rounded-2xl bg-slate-900/90 border border-slate-700/80 px-4 py-4 sm:px-6 sm:py-5 shadow-inner"
          >
            {Array.from({ length: TOTAL_LIGHTS }).map((_, colIdx) => {
              const isLit = colIdx < litCount && (phase === "lights" || phase === "hold");
              return (
                <div
                  key={colIdx}
                  className="flex flex-col gap-2 rounded-xl bg-slate-950 border border-slate-800 p-2 sm:p-2.5"
                >
                  {[0, 1].map((rowIdx) => (
                    <span
                      key={rowIdx}
                      className={`block w-7 h-7 sm:w-9 sm:h-9 rounded-full border ${
                        isLit
                          ? "bg-rose-500 border-rose-300 shadow-[0_0_20px_rgba(244,63,94,0.95)]"
                          : "bg-slate-800 border-slate-700"
                      }`}
                    />
                  ))}
                </div>
              );
            })}
          </div>

          {/* Phase copy */}
          <div className="text-center max-w-md">
            {phase === "roundResult" && lastTime !== null ? (
              <>
                <p className="text-4xl sm:text-5xl font-black tabular-nums">
                  {lastTime} <span className="text-xl text-emerald-400">{t.ms}</span>
                </p>
                <p className="mt-2 text-xs sm:text-sm text-slate-300">
                  {copy.distanceLabel}: {f1DistanceAt300Kmh(lastTime).toFixed(1)} m · {copy.idleDesc}
                </p>
              </>
            ) : (
              <>
                <p className="text-2xl sm:text-3xl font-black tracking-tight">
                  {phase === "idle"
                    ? copy.idleTitle
                    : phase === "lights" || phase === "hold"
                      ? copy.waitingTitle
                      : phase === "go"
                        ? copy.goTitle
                        : phase === "jumpStart"
                          ? copy.earlyTitle
                          : copy.interruptedTitle}
                </p>
                <p className="mt-2 text-xs sm:text-sm opacity-85">
                  {phase === "idle"
                    ? copy.idleDesc
                    : phase === "lights" || phase === "hold"
                      ? copy.waitingDesc
                      : phase === "go"
                        ? copy.goDesc
                        : phase === "jumpStart"
                          ? copy.earlyDesc
                          : copy.interruptedDesc}
                </p>
              </>
            )}
          </div>
        </div>
      )}

      {/* Completed Results */}
      {phase === "done" && summary.avgMs !== null && (
        <div
          data-testid="tool-surface"
          className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl overflow-hidden"
        >
          <div className="bg-slate-950 text-white p-6 sm:p-8 text-center">
            <div className="inline-flex items-center gap-2 mb-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                {f1Mode === "single" ? copy.modeSingle : copy.modeSeries}
              </span>
              {isNewPb && (
                <span className="rounded-full bg-emerald-500/20 border border-emerald-400/40 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
                  {ui.newPb}
                </span>
              )}
            </div>
            <div className="text-6xl font-black tabular-nums">
              {summary.avgMs}
              <span className="ml-1.5 text-2xl font-medium text-emerald-400">{t.ms}</span>
            </div>
            <p className="mt-3 text-sm text-slate-300">
              {formatPhysicalComparison(summary.avgMs, lang)}
            </p>
            {pbGap !== null && pbGap > 0 && pbGap <= 30 && (
              <p className="mt-2 text-xs font-semibold text-amber-300">
                {ui.pbGap.replace("{delta}", String(pbGap))}
              </p>
            )}
          </div>

          <div className="grid grid-cols-3 divide-x divide-slate-100 dark:divide-slate-800 border-b border-slate-100 dark:border-slate-800">
            <div className="p-4 text-center">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {copy.bestLabel}
              </p>
              <p className="mt-1 text-xl sm:text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
                {summary.bestMs} {t.ms}
              </p>
            </div>
            <div className="p-4 text-center">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {copy.distanceLabel}
              </p>
              <p className="mt-1 text-xl sm:text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
                {summary.distanceMeters300Kmh?.toFixed(1)} m
              </p>
            </div>
            <div className="p-4 text-center">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {copy.jumpStartsLabel}
              </p>
              <p className="mt-1 text-xl sm:text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
                {summary.jumpStarts}
              </p>
            </div>
          </div>

          {records.length > 1 && (
            <div className="p-5 border-b border-slate-100 dark:border-slate-800">
              <div className="grid grid-cols-5 gap-2">
                {records.map((ms, idx) => (
                  <div
                    key={idx}
                    className={`rounded-xl p-2.5 text-center border ${
                      ms === summary.bestMs
                        ? "bg-emerald-50/80 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-700"
                        : "bg-slate-50 dark:bg-slate-800/60 border-slate-200/70 dark:border-slate-800"
                    }`}
                  >
                    <p className="text-[11px] text-slate-400">#{idx + 1}</p>
                    <p className="font-bold tabular-nums text-slate-900 dark:text-white">
                      {ms}
                    </p>
                    <p className="text-[11px] text-slate-400">{t.ms}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="p-5 sm:p-6 space-y-4">
            <button
              type="button"
              onClick={() => resetAll()}
              className="w-full rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white py-3.5 px-5 font-bold transition-colors"
            >
              {copy.playAgainButton}
            </button>

            <ToolShareBar
              lang={lang}
              t={t}
              toolSlug="/f1-reaction-time-test"
              cardTitle={tool.navLabel}
              heroValue={String(summary.avgMs)}
              heroUnit={t.ms}
              badgeText={
                (f1Mode === "single" ? copy.modeSingle : copy.modeSeries) ||
                tool.navLabel
              }
              heroMsForPhysics={summary.avgMs}
              stats={[
                { label: copy.bestLabel, value: `${summary.bestMs} ${t.ms}` },
                {
                  label: copy.distanceLabel || "300 km/h",
                  value: `${summary.distanceMeters300Kmh?.toFixed(1)} m`,
                },
                {
                  label: copy.jumpStartsLabel || "Jump Starts",
                  value: String(summary.jumpStarts),
                },
              ]}
              roundChips={records.map((ms, i) => ({
                label: `#${i + 1}`,
                value: `${ms} ${t.ms}`,
                highlight: ms === summary.bestMs,
              }))}
              emojiInput={{
                mode: "f1",
                avgMs: summary.avgMs,
                bestMs: summary.bestMs,
                times: records,
                jumpStarts: summary.jumpStarts,
                isPersonalBest: isNewPb,
              }}
              tweetText={`F1 Lights Out reaction test: ${summary.avgMs} ms!`}
              filenameSlug={`f1-reaction-${summary.avgMs}ms`}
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
