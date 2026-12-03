"use client";

import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Lang, getLangPath } from "@/lib/i18n";
import { Translations } from "@/lib/translations";
import { loadHistory, TestSession } from "@/lib/stats";
import { getToolData, modeBundle } from "@/lib/modes/registry";
import {
  computeVisualAudioDelta,
  formatPhysicalComparison,
  getSmartNextStep,
} from "@/lib/modes/metrics";
import { loadAudioBest, saveAudioBest } from "@/lib/modes/storage";
import {
  playAudioStimulus,
  playEarlyCue,
  playHitCue,
  playPbChord,
  playTestBeep,
  triggerHaptic,
  warmAudio,
} from "@/lib/modes/audio";
import ToolShareBar from "./ToolShareBar";

type AudioPhase =
  | "idle"
  | "waiting"
  | "go"
  | "tooSoon"
  | "roundResult"
  | "interrupted"
  | "done";

const TOTAL_ROUNDS = 5;

export default function AudioReactionTest({
  lang,
  t,
}: {
  lang: Lang;
  t: Translations;
}) {
  const tool = getToolData(lang, "/audio-reaction-time-test");
  const copy = tool.interactive;
  const { ui } = modeBundle(lang);

  const [phase, setPhase] = useState<AudioPhase>("idle");
  const [rounds, setRounds] = useState<number[]>([]);
  const [lastTime, setLastTime] = useState<number | null>(null);
  const [personalBest, setPersonalBest] = useState<number | null>(null);
  const [prevBestSnapshot, setPrevBestSnapshot] = useState<number | null>(null);
  const [visualHistory, setVisualHistory] = useState<TestSession[]>([]);

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const rafRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);
  const surfaceRef = useRef<HTMLDivElement>(null);
  const heldRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    setPersonalBest(loadAudioBest());
    setVisualHistory(loadHistory());
  }, []);

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  useEffect(() => () => clearTimer(), [clearTimer]);

  const startWaiting = useCallback(() => {
    clearTimer();
    startTimeRef.current = null;
    warmAudio();
    setPhase("waiting");
    const delay = 1500 + Math.random() * 3000;
    timerRef.current = setTimeout(() => {
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null;
        flushSync(() => setPhase("go"));
        playAudioStimulus();
      });
    }, delay);
  }, [clearTimer]);

  const resetTest = useCallback(() => {
    clearTimer();
    startTimeRef.current = null;
    setRounds([]);
    setLastTime(null);
    setPrevBestSnapshot(loadAudioBest());
    setVisualHistory(loadHistory());
    setPhase("idle");
  }, [clearTimer]);

  useLayoutEffect(() => {
    if (phase === "go") {
      startTimeRef.current = performance.now();
    }
    if (phase === "waiting") {
      surfaceRef.current?.focus({ preventScroll: true });
    }
  }, [phase]);

  const handleTrigger = useCallback(
    (inputKey?: string) => {
      if (inputKey) {
        if (heldRef.current.has(inputKey)) return;
        heldRef.current.add(inputKey);
      }

      if (phase === "idle") {
        setPrevBestSnapshot(loadAudioBest());
        startWaiting();
        return;
      }

      if (phase === "waiting") {
        clearTimer();
        startTimeRef.current = null;
        playEarlyCue();
        triggerHaptic([35, 30, 35]);
        setPhase("tooSoon");
        return;
      }

      if (phase === "go" && startTimeRef.current !== null) {
        const elapsed = Math.max(0, Math.round(performance.now() - startTimeRef.current));
        startTimeRef.current = null;
        const nextRounds = [...rounds, elapsed];
        setLastTime(elapsed);
        setRounds(nextRounds);
        triggerHaptic(14);

        if (nextRounds.length >= TOTAL_ROUNDS) {
          const avg = Math.round(
            nextRounds.reduce((s, r) => s + r, 0) / nextRounds.length,
          );
          const currentBest = loadAudioBest();
          setPersonalBest(saveAudioBest(avg));
          if (currentBest !== null && avg < currentBest) playPbChord();
          else playHitCue();
          setVisualHistory(loadHistory());
          setPhase("done");
        } else {
          playHitCue();
          setPhase("roundResult");
        }
        return;
      }

      if (phase === "tooSoon" || phase === "interrupted" || phase === "roundResult") {
        startWaiting();
      }
    },
    [phase, rounds, startWaiting, clearTimer],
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
      if (phase === "waiting" || phase === "go") {
        clearTimer();
        startTimeRef.current = null;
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
        ["idle", "waiting", "go", "tooSoon", "interrupted", "roundResult"].includes(
          phase,
        )
      ) {
        e.preventDefault();
        handleTrigger("key:Space");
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

  const avg =
    rounds.length > 0
      ? Math.round(rounds.reduce((s, r) => s + r, 0) / rounds.length)
      : null;
  const best = rounds.length > 0 ? Math.min(...rounds) : null;
  const sorted = [...rounds].sort((a, b) => a - b);
  const median = sorted.length > 0 ? sorted[Math.floor(sorted.length / 2)] : null;
  const isNewPb =
    phase === "done" &&
    avg !== null &&
    prevBestSnapshot !== null &&
    avg < prevBestSnapshot;
  const pbGap =
    phase === "done" &&
    avg !== null &&
    prevBestSnapshot !== null &&
    avg >= prevBestSnapshot
      ? avg - prevBestSnapshot
      : null;

  const delta = computeVisualAudioDelta(avg, visualHistory);
  const nextStep = getSmartNextStep({
    source: "audio",
    avgMs: avg,
    lang,
    hasVisualHistory: visualHistory.length > 0,
  });
  const nextCopy = ui.smartNextReasons[nextStep.reasonKey];

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              warmAudio();
              playTestBeep();
            }}
            className="inline-flex items-center gap-2 rounded-lg border border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1.5 text-xs sm:text-sm font-semibold text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-950/70 transition-colors"
          >
            <svg
              aria-hidden="true"
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
            </svg>
            <span>{copy.testSound}</span>
          </button>
          <span className="text-xs text-slate-500 dark:text-slate-400 hidden sm:inline">
            {copy.soundReadyHint}
          </span>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
          <span>
            {copy.roundLabel} {Math.min(rounds.length + (phase === "roundResult" ? 0 : 1), TOTAL_ROUNDS)} / {TOTAL_ROUNDS}
          </span>
          {personalBest !== null && (
            <span className="rounded-md bg-slate-100 dark:bg-slate-800 px-2.5 py-1 font-semibold">
              {copy.bestLabel}: {personalBest} {t.ms}
            </span>
          )}
        </div>
      </div>

      {/* Low-glare auditory surface */}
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
            handleTrigger(`pointer:${e.pointerId}`);
          }}
          onKeyDown={(e) => {
            if (e.key === " " || e.key === "Enter") {
              e.preventDefault();
              if (!e.repeat) handleTrigger(`key:${e.code || e.key}`);
            }
          }}
          className={`w-full min-h-[300px] rounded-2xl cursor-pointer select-none touch-manipulation p-6 sm:p-8 flex flex-col items-center justify-center text-center border shadow-xl ${
            phase === "go"
              ? "bg-emerald-500 text-slate-950 border-emerald-400"
              : phase === "tooSoon"
                ? "bg-amber-400 text-slate-950 border-amber-300"
                : "bg-slate-950 text-white border-slate-800"
          }`}
        >
          {phase === "roundResult" && lastTime !== null ? (
            <>
              <p className="text-xs uppercase tracking-widest text-slate-400 mb-2">
                {copy.roundLabel} {rounds.length} / {TOTAL_ROUNDS}
              </p>
              <p className="text-6xl font-black tabular-nums">
                {lastTime}
                <span className="ml-1.5 text-2xl font-medium text-emerald-400">{t.ms}</span>
              </p>
              <p className="mt-4 text-sm text-slate-300">{copy.idleDesc}</p>
            </>
          ) : (
            <>
              <div className="mb-4 w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center">
                <svg
                  aria-hidden="true"
                  className="w-7 h-7"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                  <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                  <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                </svg>
              </div>
              <p className="text-2xl sm:text-3xl font-black tracking-tight">
                {phase === "idle"
                  ? copy.idleTitle
                  : phase === "waiting"
                    ? copy.waitingTitle
                    : phase === "go"
                      ? copy.goTitle
                      : phase === "tooSoon"
                        ? copy.earlyTitle
                        : copy.interruptedTitle}
              </p>
              <p className="mt-2.5 max-w-md text-sm opacity-85">
                {phase === "idle"
                  ? copy.idleDesc
                  : phase === "waiting"
                    ? copy.waitingDesc
                    : phase === "go"
                      ? copy.goDesc
                      : phase === "tooSoon"
                        ? copy.earlyDesc
                        : copy.interruptedDesc}
              </p>
              {phase === "idle" && copy.closeEyesHint && (
                <p className="mt-4 text-xs text-slate-400 max-w-md">{copy.closeEyesHint}</p>
              )}
            </>
          )}
        </div>
      )}

      {/* Results + Audio vs Visual Comparison */}
      {phase === "done" && avg !== null && best !== null && median !== null && (
        <div
          data-testid="tool-surface"
          className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl overflow-hidden"
        >
          <div className="bg-slate-950 text-white p-6 sm:p-8 text-center">
            <div className="inline-flex items-center gap-2 mb-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                {copy.averageLabel}
              </span>
              {isNewPb && (
                <span className="rounded-full bg-emerald-500/20 border border-emerald-400/40 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
                  {ui.newPb}
                </span>
              )}
            </div>
            <div className="text-6xl font-black tabular-nums">
              {avg}
              <span className="ml-1.5 text-2xl font-medium text-emerald-400">{t.ms}</span>
            </div>
            <p className="mt-3 text-sm text-slate-300">
              {formatPhysicalComparison(avg, lang)}
            </p>
            {pbGap !== null && pbGap > 0 && pbGap <= 30 && (
              <p className="mt-2 text-xs font-semibold text-amber-300">
                {ui.pbGap.replace("{delta}", String(pbGap))}
              </p>
            )}
          </div>

          {/* Audio vs Visual Comparison Card */}
          <div className="px-6 py-4 bg-emerald-50/70 dark:bg-emerald-950/30 border-b border-slate-100 dark:border-slate-800">
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 mb-1">
              {copy.audioVsVisualTitle}
            </p>
            {delta.latestVisualAvg !== null && delta.deltaVsLatest !== null ? (
              <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                {delta.deltaVsLatest > 0
                  ? (copy.audioFasterText || "")
                      .replace("{delta}", String(delta.deltaVsLatest))
                      .replace("{visual}", String(delta.latestVisualAvg))
                  : delta.deltaVsLatest < 0
                    ? (copy.audioSlowerText || "")
                        .replace("{delta}", String(Math.abs(delta.deltaVsLatest)))
                        .replace("{visual}", String(delta.latestVisualAvg))
                    : (copy.audioEqualText || "").replace(
                        "{visual}",
                        String(delta.latestVisualAvg),
                      )}
              </p>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm text-slate-700 dark:text-slate-300">
                  {copy.noVisualBaselineText}
                </p>
                <Link
                  href={getLangPath(lang, "")}
                  className="text-xs font-bold text-emerald-700 dark:text-emerald-300 underline underline-offset-4"
                >
                  {copy.takeVisualTestCta}
                </Link>
              </div>
            )}
          </div>

          <div className="grid grid-cols-3 divide-x divide-slate-100 dark:divide-slate-800 border-b border-slate-100 dark:border-slate-800">
            <div className="p-4 text-center">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {copy.bestLabel}
              </p>
              <p className="mt-1 text-xl sm:text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
                {best} {t.ms}
              </p>
            </div>
            <div className="p-4 text-center">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {copy.medianLabel}
              </p>
              <p className="mt-1 text-xl sm:text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
                {median} {t.ms}
              </p>
            </div>
            <div className="p-4 text-center">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {copy.averageLabel}
              </p>
              <p className="mt-1 text-xl sm:text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
                {avg} {t.ms}
              </p>
            </div>
          </div>

          <div className="p-5 border-b border-slate-100 dark:border-slate-800 grid grid-cols-5 gap-2">
            {rounds.map((ms, idx) => (
              <div
                key={idx}
                className={`rounded-xl p-2.5 text-center border ${
                  ms === best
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

          <div className="p-5 sm:p-6 space-y-4">
            <button
              type="button"
              onClick={resetTest}
              className="w-full rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white py-3.5 px-5 font-bold transition-colors"
            >
              {copy.playAgainButton}
            </button>

            <ToolShareBar
              lang={lang}
              t={t}
              toolSlug="/audio-reaction-time-test"
              cardTitle={tool.navLabel}
              heroValue={String(avg)}
              heroUnit={t.ms}
              badgeText={copy.averageLabel}
              heroMsForPhysics={avg}
              stats={[
                { label: copy.bestLabel, value: `${best} ${t.ms}` },
                { label: copy.medianLabel, value: `${median} ${t.ms}` },
                {
                  label: "VS Visual",
                  value:
                    delta.deltaVsLatest !== null
                      ? `${delta.deltaVsLatest >= 0 ? "-" : "+"}${Math.abs(delta.deltaVsLatest)} ${t.ms}`
                      : "—",
                },
              ]}
              roundChips={rounds.map((ms, i) => ({
                label: `#${i + 1}`,
                value: `${ms} ${t.ms}`,
                highlight: ms === best,
              }))}
              emojiInput={{
                mode: "audio",
                avgMs: avg,
                bestMs: best,
                times: rounds,
                isPersonalBest: isNewPb,
              }}
              tweetText={`Audio reaction time test: ${avg} ms average (best ${best} ms)!`}
              filenameSlug={`audio-reaction-${avg}ms`}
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
