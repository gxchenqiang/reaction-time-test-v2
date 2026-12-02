"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import Link from "next/link";
import { Engine, State, active } from "@/lib/challenge/engine";
import { Mode, RULES_V1 } from "@/lib/challenge/rules";
import { computeStats } from "@/lib/challenge/scoring";

const initialState = (mode: Mode): State => ({
  mode,
  phase: "idle",
  records: [],
  signal: null,
  release: false,
  input: null,
});

// A small adapter over the same timing, release guards and scoring used by
// friend challenges. Practice never writes to challenge history or share URLs.
export default function ReactionPractice({ mode }: { mode: Mode }) {
  const reflex = mode === "advanced";
  const [state, setState] = useState<State>(() => initialState(mode));
  const [sessionBest, setSessionBest] = useState<number | null>(null);
  const [completedRuns, setCompletedRuns] = useState(0);
  const engine = useRef<Engine | null>(null);
  const surface = useRef<HTMLDivElement>(null);
  const startButton = useRef<HTMLButtonElement>(null);
  const running = active(state.phase);
  const stats = computeStats(mode, state.records);
  const total = RULES_V1[mode].rounds;

  useEffect(() => {
    setState(initialState(mode));
    setSessionBest(null);
    setCompletedRuns(0);
    const game = new Engine(mode, (next) => {
      if (next.phase === "signal") flushSync(() => setState(next));
      else setState(next);
    });
    engine.current = game;
    const pointerUp = (event: PointerEvent) => game.up(`pointer:${event.pointerId}`);
    const keyUp = (event: KeyboardEvent) => {
      if (event.code === "Space" || event.code === "Enter") game.up(event.code);
    };
    const abort = () => game.abort();
    const visibility = () => {
      if (document.hidden) game.abort();
    };
    window.addEventListener("pointerup", pointerUp);
    window.addEventListener("pointercancel", pointerUp);
    window.addEventListener("keyup", keyUp);
    window.addEventListener("blur", abort);
    window.addEventListener("pagehide", abort);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      game.dispose();
      if (engine.current === game) engine.current = null;
      window.removeEventListener("pointerup", pointerUp);
      window.removeEventListener("pointercancel", pointerUp);
      window.removeEventListener("keyup", keyUp);
      window.removeEventListener("blur", abort);
      window.removeEventListener("pagehide", abort);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, [mode]);

  useEffect(() => {
    if (state.phase === "completed") {
      setCompletedRuns((previous) => previous + 1);
      if (!reflex) {
        const score = computeStats(mode, state.records).score10;
        if (score !== null) {
          setSessionBest((previous) =>
            previous === null ? score : Math.min(previous, score)
          );
        }
      }
    }
    if (["completed", "invalid", "aborted"].includes(state.phase)) {
      startButton.current?.focus({ preventScroll: true });
    }
  }, [state, mode, reflex]);

  let label = "Ready to play?";
  let detail = "Start a run, then focus on this area.";
  let color = "bg-slate-900 text-white border border-slate-800";
  if (state.phase === "ready") {
    label = "Get ready";
    detail = "Release your input and wait for the first round.";
    color = "bg-slate-800 text-white border border-slate-700";
  } else if (state.release) {
    label = "Release to continue";
    detail = "Lift your finger or release the key before the next signal.";
    color = "bg-slate-800 text-white border border-slate-700";
  } else if (state.phase === "waiting") {
    label = "Wait for the signal…";
    detail = "Do not press yet.";
    color = "bg-rose-600 text-white border border-rose-500";
  } else if (state.phase === "signal") {
    const go = state.signal === "g";
    label = go ? "GO — react now!" : "WAIT — do not press";
    detail = go ? "Click, tap, or press Space / Enter." : "Hold back until the next round.";
    color = go
      ? "bg-emerald-500 text-slate-950 border border-emerald-400"
      : "bg-blue-600 text-white border border-blue-500";
  } else if (state.phase === "feedback") {
    const last = state.records[state.records.length - 1];
    label =
      typeof last === "number"
        ? `${last} ms`
        : last[1] === "h"
          ? `${last[2]} ms — correct`
          : last[1] === "w"
            ? "Correct — you waited"
            : last[1] === "f"
              ? "False alarm — blue means wait"
              : last[1] === "e"
                ? "Too early — wait for the signal"
                : "Missed green signal";
    detail = "Release your input. The next round starts automatically.";
    color = "bg-slate-900 text-white border border-slate-800";
  } else if (state.phase === "completed") {
    label = "Run complete";
    detail = "Your results are below. Take a break or play another run.";
    color = "bg-slate-900 text-white border border-amber-400/45";
  } else if (state.phase === "invalid") {
    label = state.reason === "early" ? "Too soon — run ended" : "Time ran out — run ended";
    detail = "Only a complete five-round run counts toward your session best.";
    color = "bg-orange-500 text-white border border-orange-400";
  } else if (state.phase === "aborted") {
    label = "Run stopped";
    detail =
      "You stopped the run, or the window lost focus or became hidden. Start a fresh run when ready.";
    color = "bg-slate-800 text-white border border-slate-700";
  }

  return (
    <section
      aria-label={reflex ? "Visual reflex exercise" : "Five-round speed game"}
      className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm sm:p-6"
    >
      <p
        id="practice-controls"
        className="mb-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
      >
        {reflex
          ? "20 rounds: respond only to green GO. Do nothing on blue WAIT. Accuracy matters as well as speed."
          : "Five rounds: respond to green as quickly as you can. A false start or a five-second timeout ends the run."}{" "}
        Use a primary mouse click, a tap, or Space / Enter while the test area is focused.
      </p>
      <div className="mb-3 flex flex-wrap justify-between gap-2 text-sm font-medium text-slate-700 dark:text-slate-300 tabular-nums">
        <span>
          {running
            ? `Round ${Math.min(state.records.length + 1, total)} of ${total}`
            : `${total}-round ${reflex ? "reflex test" : "game"}`}
        </span>
        <span>Completed runs: {completedRuns}</span>
      </div>
      <div
        ref={surface}
        data-testid="practice-surface"
        data-phase={state.phase}
        data-signal={state.signal ?? ""}
        data-release={String(state.release)}
        role="button"
        tabIndex={0}
        aria-label={label}
        aria-describedby="practice-controls"
        aria-disabled={!running}
        className={`flex min-h-[260px] touch-manipulation select-none flex-col items-center justify-center rounded-xl px-5 py-8 text-center shadow-lg ${color}`}
        onPointerDown={(event) => {
          if (!event.isPrimary || event.button !== 0) return;
          event.preventDefault();
          surface.current?.focus({ preventScroll: true });
          const input =
            event.pointerType === "touch"
              ? "touch"
              : event.pointerType === "pen"
                ? "pen"
                : "mouse";
          engine.current?.down(`pointer:${event.pointerId}`, input);
        }}
        onKeyDown={(event) => {
          if (event.code !== "Space" && event.code !== "Enter") return;
          event.preventDefault();
          if (!event.repeat) engine.current?.down(event.code, "keyboard");
        }}
      >
        {state.phase === "waiting" && (
          <div className="mb-3 w-11 h-11 rounded-full bg-white/15 flex items-center justify-center animate-pulse">
            <span className="w-3.5 h-3.5 rounded-full bg-white" />
          </div>
        )}
        {state.phase === "signal" && state.signal === "g" && (
          <div className="mb-3 w-12 h-12 rounded-2xl bg-slate-950/15 flex items-center justify-center">
            <svg aria-hidden="true" className="w-7 h-7" viewBox="0 0 24 24" fill="none">
              <path
                d="M13.5 2.5L4.5 13.5H11.5L10.5 21.5L19.5 10.5H12.5L13.5 2.5Z"
                fill="currentColor"
              />
            </svg>
          </div>
        )}
        {state.phase === "signal" && state.signal === "n" && (
          <div className="mb-3 w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center">
            <svg aria-hidden="true" className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="9" />
              <line x1="9" y1="9" x2="15" y2="15" />
            </svg>
          </div>
        )}
        <span className="text-2xl font-black sm:text-3xl tabular-nums">{label}</span>
        <span className="mt-3 max-w-lg text-sm opacity-90">{detail}</span>
      </div>
      <div className="mt-4 flex flex-wrap gap-3">
        <button
          ref={startButton}
          type="button"
          disabled={running}
          className="rounded-xl bg-amber-400 px-5 py-3 font-bold text-slate-950 hover:bg-amber-300 disabled:cursor-default disabled:opacity-50 transition-colors"
          onClick={() => {
            engine.current?.start();
            surface.current?.focus({ preventScroll: true });
          }}
        >
          {state.phase === "idle" ? (reflex ? "Start reflex test" : "Start game") : "Play again"}
        </button>
        {running && (
          <button
            type="button"
            onClick={() => engine.current?.abort()}
            className="rounded-xl border border-slate-300 dark:border-slate-700 px-5 py-3 font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            Stop run
          </button>
        )}
      </div>
      <p role="status" className="mt-4 text-sm text-slate-600 dark:text-slate-400">
        {state.phase === "completed"
          ? "Run complete. Results are available below."
          : state.phase === "invalid" || state.phase === "aborted"
            ? `${label}. ${detail}`
            : running
              ? "Run in progress. Follow the visual signal in the test area."
              : "Start when you are ready."}
      </p>
      {state.phase === "completed" && (
        <div
          data-testid="practice-results"
          className="mt-5 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 p-5"
        >
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {reflex ? "Your reflex test results" : "Your game results"}
          </h2>
          <dl className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {(reflex
              ? [
                  ["Correct responses", `${stats.correct} / ${total}`],
                  ["Green hits", `${stats.hit} / 12`],
                  ["Correct waits", `${stats.withhold} / 8`],
                  ["Missed green", stats.miss],
                  ["False alarms", stats.falseAlarm],
                  ["Early responses", stats.early],
                  [
                    "Average correct-hit time",
                    stats.score10 === null ? "No correct hits" : `${stats.score10 / 10} ms`,
                  ],
                ]
              : [
                  ["Five-round average", `${stats.score10! / 10} ms`],
                  ["Fastest round", `${Math.min(...(state.records as number[]))} ms`],
                  [
                    "Best average this visit",
                    sessionBest === null ? "—" : `${sessionBest / 10} ms`,
                  ],
                ]
            ).map(([name, value]) => (
              <div key={name}>
                <dt className="text-sm text-slate-600 dark:text-slate-400">{name}</dt>
                <dd className="mt-1 text-lg font-bold text-slate-900 dark:text-white tabular-nums">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
          {!reflex && (
            <ol
              aria-label="Round times"
              className="mt-4 flex flex-wrap gap-3 text-sm text-slate-700 dark:text-slate-300 tabular-nums"
            >
              {(state.records as number[]).map((time, index) => (
                <li key={index}>
                  Round {index + 1}: {time} ms
                </li>
              ))}
            </ol>
          )}
          <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {reflex
              ? "Hit time includes correct green responses only. Always read it alongside mistakes; it cannot be compared directly with a simple five-round test."
              : "Your best average uses completed runs from this visit only and resets when this game is reopened or refreshed."}{" "}
            Browser and device latency affect every score.
          </p>
          <Link
            href={reflex ? "/challenge?mode=advanced" : "/challenge"}
            className="mt-4 inline-block font-semibold text-blue-700 dark:text-amber-400 underline underline-offset-4"
          >
            Try a friend challenge
          </Link>
        </div>
      )}
    </section>
  );
}
