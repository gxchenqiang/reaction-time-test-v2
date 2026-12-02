"use client";

import { useState } from "react";
import { TestSession } from "@/lib/stats";
import { Translations } from "@/lib/translations";

interface HistoryChartProps {
  history: TestSession[];
  t: Translations;
}

const SVG_W = 560;
const SVG_H = 190;
const PAD_L = 48;
const PAD_R = 16;
const PAD_T = 16;
const PAD_B = 28;
const PLOT_W = SVG_W - PAD_L - PAD_R;
const PLOT_H = SVG_H - PAD_T - PAD_B;

export default function HistoryChart({ history, t }: HistoryChartProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const data = history
    .slice(0, 10)
    .reverse()
    .map((s, i) => ({
      name: `#${i + 1}`,
      avg: s.average,
      best: s.best,
    }));

  if (data.length === 0) return null;

  if (data.length === 1) {
    const only = data[0];
    return (
      <div data-testid="history-chart" className="py-2">
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-amber-300/70 dark:border-amber-500/35 bg-amber-50/80 dark:bg-amber-500/10 p-4 text-center">
            <p className="text-xs font-medium text-amber-800 dark:text-amber-300 uppercase tracking-wide">
              {only.name} · {t.average}
            </p>
            <p className="mt-1 text-2xl font-black text-slate-900 dark:text-white tabular-nums">
              {only.avg}
              <span className="ml-1 text-sm font-medium text-slate-500 dark:text-slate-400">
                {t.ms}
              </span>
            </p>
          </div>
          <div className="rounded-xl border border-blue-200/70 dark:border-blue-900/60 bg-blue-50/70 dark:bg-blue-950/30 p-4 text-center">
            <p className="text-xs font-medium text-blue-700 dark:text-blue-300 uppercase tracking-wide">
              {only.name} · {t.best}
            </p>
            <p className="mt-1 text-2xl font-black text-slate-900 dark:text-white tabular-nums">
              {only.best}
              <span className="ml-1 text-sm font-medium text-slate-500 dark:text-slate-400">
                {t.ms}
              </span>
            </p>
          </div>
        </div>
      </div>
    );
  }

  const allValues = data.flatMap((d) => [d.avg, d.best]);
  const rawMin = Math.min(...allValues);
  const rawMax = Math.max(...allValues);
  const span = Math.max(20, rawMax - rawMin);
  const minY = Math.max(0, Math.floor((rawMin - span * 0.15) / 10) * 10);
  const maxY = Math.ceil((rawMax + span * 0.15) / 10) * 10;
  const rangeY = Math.max(10, maxY - minY);

  const ticks = [0, 1, 2, 3].map((step) =>
    Math.round(minY + (rangeY * step) / 3)
  );

  const xFor = (i: number) =>
    PAD_L + (data.length === 1 ? PLOT_W / 2 : (i / (data.length - 1)) * PLOT_W);
  const yFor = (val: number) =>
    PAD_T + PLOT_H - ((val - minY) / rangeY) * PLOT_H;

  const avgPoints = data.map((d, i) => `${xFor(i).toFixed(1)},${yFor(d.avg).toFixed(1)}`);
  const bestPoints = data.map((d, i) => `${xFor(i).toFixed(1)},${yFor(d.best).toFixed(1)}`);

  const areaPath = `M ${xFor(0).toFixed(1)},${(PAD_T + PLOT_H).toFixed(1)} L ${avgPoints.join(" L ")} L ${xFor(data.length - 1).toFixed(1)},${(PAD_T + PLOT_H).toFixed(1)} Z`;

  const activePoint = activeIndex !== null ? data[activeIndex] : null;

  return (
    <div data-testid="history-chart" className="relative">
      {activePoint && activeIndex !== null && (
        <div className="mb-2 flex items-center justify-center gap-4 text-xs font-medium text-slate-600 dark:text-slate-300 tabular-nums">
          <span className="font-bold text-slate-900 dark:text-white">{activePoint.name}</span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            {t.average}: <strong className="text-slate-900 dark:text-white">{activePoint.avg}{t.ms}</strong>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-blue-500" />
            {t.best}: <strong className="text-slate-900 dark:text-white">{activePoint.best}{t.ms}</strong>
          </span>
        </div>
      )}

      <svg
        viewBox={`0 0 ${SVG_W} ${SVG_H}`}
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label={`${t.history}: ${t.average} & ${t.best}`}
        onMouseLeave={() => setActiveIndex(null)}
      >
        <defs>
          <linearGradient id="rttAvgArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.0" />
          </linearGradient>
        </defs>

        {/* Horizontal gridlines & Y labels */}
        {ticks.map((tick) => {
          const y = yFor(tick);
          return (
            <g key={tick}>
              <line
                x1={PAD_L}
                y1={y}
                x2={SVG_W - PAD_R}
                y2={y}
                className="stroke-slate-200 dark:stroke-slate-800"
                strokeDasharray="3 3"
                strokeWidth={1}
              />
              <text
                x={PAD_L - 8}
                y={y + 4}
                textAnchor="end"
                className="fill-slate-400 dark:fill-slate-500 text-[11px] tabular-nums"
              >
                {tick}{t.ms}
              </text>
            </g>
          );
        })}

        {/* Area fill under average */}
        <path d={areaPath} fill="url(#rttAvgArea)" />

        {/* Best line (dashed blue) */}
        <polyline
          fill="none"
          stroke="#3b82f6"
          strokeWidth={2}
          strokeDasharray="5 4"
          strokeLinejoin="round"
          strokeLinecap="round"
          points={bestPoints.join(" ")}
        />

        {/* Average line (solid amber) */}
        <polyline
          fill="none"
          stroke="#f59e0b"
          strokeWidth={2.5}
          strokeLinejoin="round"
          strokeLinecap="round"
          points={avgPoints.join(" ")}
        />

        {/* X labels, vertical hover guide, and interactive dots */}
        {data.map((d, i) => {
          const cx = xFor(i);
          const cyAvg = yFor(d.avg);
          const cyBest = yFor(d.best);
          const isActive = activeIndex === i;

          return (
            <g key={d.name}>
              {isActive && (
                <line
                  x1={cx}
                  y1={PAD_T}
                  x2={cx}
                  y2={PAD_T + PLOT_H}
                  className="stroke-slate-300 dark:stroke-slate-700"
                  strokeWidth={1}
                />
              )}
              <text
                x={cx}
                y={SVG_H - 6}
                textAnchor="middle"
                className={`text-[11px] tabular-nums ${
                  isActive
                    ? "fill-slate-900 dark:fill-white font-semibold"
                    : "fill-slate-400 dark:fill-slate-500"
                }`}
              >
                {d.name}
              </text>
              <circle
                cx={cx}
                cy={cyBest}
                r={isActive ? 5 : 3.5}
                fill="#3b82f6"
                className="stroke-white dark:stroke-slate-900"
                strokeWidth={1.5}
              />
              <circle
                cx={cx}
                cy={cyAvg}
                r={isActive ? 5.5 : 4}
                fill="#f59e0b"
                className="stroke-white dark:stroke-slate-900"
                strokeWidth={1.5}
              />
              {/* Invisible wider hit column for easy hover/focus */}
              <rect
                x={cx - Math.max(14, PLOT_W / (data.length * 2))}
                y={PAD_T}
                width={Math.max(28, PLOT_W / data.length)}
                height={PLOT_H}
                fill="transparent"
                tabIndex={0}
                aria-label={`${d.name}: ${t.average} ${d.avg} ${t.ms}, ${t.best} ${d.best} ${t.ms}`}
                onMouseEnter={() => setActiveIndex(i)}
                onFocus={() => setActiveIndex(i)}
                onBlur={() => setActiveIndex(null)}
              />
            </g>
          );
        })}
      </svg>

      {/* Legend */}
      <div className="flex gap-5 justify-center mt-2">
        <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
          <svg aria-hidden="true" width="18" height="4" viewBox="0 0 18 4">
            <line x1="0" y1="2" x2="18" y2="2" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
          <span>{t.average}</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
          <svg aria-hidden="true" width="18" height="4" viewBox="0 0 18 4">
            <line x1="0" y1="2" x2="18" y2="2" stroke="#3b82f6" strokeWidth="2" strokeDasharray="4 3" strokeLinecap="round" />
          </svg>
          <span>{t.best}</span>
        </div>
      </div>
    </div>
  );
}
