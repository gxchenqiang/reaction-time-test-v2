"use client";

import Link from "next/link";
import { challengeStrings } from "@/lib/challenge/strings";
import { useEffect, useRef } from "react";
import { TestRound } from "@/lib/stats";
import { Translations } from "@/lib/translations";
import { Lang, getLangPath } from "@/lib/i18n";

interface ResultsPanelProps {
  t: Translations;
  lang: Lang;
  rounds: TestRound[];
  avg: number;
  best: number;
  previousBestAvg?: number | null;
  categoryLabel: string;
  categoryDesc: string;
  onPlayAgain: () => void;
}

const SITE_URL = "https://reactiontimetestonline.com";

function drawResultsCard(
  canvas: HTMLCanvasElement,
  {
    avg,
    best,
    median,
    categoryLabel,
    rounds,
    t,
  }: {
    avg: number;
    best: number;
    median: number;
    categoryLabel: string;
    rounds: TestRound[];
    t: Translations;
  }
) {
  const W = 640;
  const H = 480;
  canvas.width = W * 2;
  canvas.height = H * 2;
  canvas.style.width = `${W}px`;
  canvas.style.height = `${H}px`;

  const ctx = canvas.getContext("2d")!;
  const msLabel = t.ms;
  const fontStack = 'Inter, -apple-system, BlinkMacSystemFont, "PingFang SC", system-ui, sans-serif';
  ctx.scale(2, 2);

  // Dark slate card background
  ctx.fillStyle = "#0f172a";
  ctx.fillRect(0, 0, W, H);

  // Subtle top radial glow
  const glow = ctx.createRadialGradient(W / 2, 0, 20, W / 2, 0, 340);
  glow.addColorStop(0, "rgba(251, 191, 36, 0.20)");
  glow.addColorStop(1, "rgba(15, 23, 42, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, 240);

  // Top amber accent bar
  const accentGrad = ctx.createLinearGradient(0, 0, W, 0);
  accentGrad.addColorStop(0, "#fde047");
  accentGrad.addColorStop(1, "#f59e0b");
  ctx.fillStyle = accentGrad;
  ctx.fillRect(0, 0, W, 5);

  // Option A dark brand header badge + yellow bolt
  ctx.fillStyle = "#1e293b";
  ctx.beginPath();
  ctx.roundRect(28, 24, 24, 24, 6);
  ctx.fill();
  ctx.strokeStyle = "rgba(251, 191, 36, 0.45)";
  ctx.lineWidth = 1;
  ctx.stroke();

  // Yellow bolt inside badge
  ctx.fillStyle = "#fbbf24";
  ctx.beginPath();
  ctx.moveTo(41, 28);
  ctx.lineTo(34, 37);
  ctx.lineTo(39, 37);
  ctx.lineTo(38, 44);
  ctx.lineTo(46, 35);
  ctx.lineTo(41, 35);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#94a3b8";
  ctx.font = `600 13px ${fontStack}`;
  ctx.textAlign = "left";
  ctx.fillText("Reaction Time Test Online", 62, 41);

  ctx.fillStyle = "#64748b";
  ctx.font = `600 11px ${fontStack}`;
  ctx.textAlign = "right";
  ctx.fillText(t.yourTime.toUpperCase(), W - 28, 40);

  // Hero time number
  ctx.fillStyle = "#ffffff";
  ctx.font = `900 76px ${fontStack}`;
  const avgStr = String(avg);
  const avgWidth = ctx.measureText(avgStr).width;
  ctx.font = `600 26px ${fontStack}`;
  const msWidth = ctx.measureText(msLabel).width;
  const totalW = avgWidth + 8 + msWidth;
  const startX = (W - totalW) / 2;

  ctx.textAlign = "left";
  ctx.font = `900 76px ${fontStack}`;
  ctx.fillStyle = "#ffffff";
  ctx.fillText(avgStr, startX, 134);

  ctx.font = `600 26px ${fontStack}`;
  ctx.fillStyle = "#fbbf24";
  ctx.fillText(msLabel, startX + avgWidth + 8, 134);

  // Category pill
  ctx.font = `700 14px ${fontStack}`;
  const pillTextW = ctx.measureText(categoryLabel).width;
  const pillW = Math.min(W - 64, pillTextW + 32);
  const pillX = (W - pillW) / 2;
  ctx.fillStyle = "rgba(251, 191, 36, 0.16)";
  ctx.beginPath();
  ctx.roundRect(pillX, 154, pillW, 30, 15);
  ctx.fill();
  ctx.strokeStyle = "rgba(251, 191, 36, 0.42)";
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.fillStyle = "#fde047";
  ctx.textAlign = "center";
  ctx.fillText(categoryLabel, W / 2, 174, pillW - 16);

  // 3-stat strip (Best / Average / Median)
  const statsY = 208;
  const statsH = 74;
  ctx.fillStyle = "rgba(30, 41, 59, 0.65)";
  ctx.beginPath();
  ctx.roundRect(28, statsY, W - 56, statsH, 14);
  ctx.fill();
  ctx.strokeStyle = "rgba(51, 65, 85, 0.8)";
  ctx.stroke();

  const colW = (W - 56) / 3;
  const statItems = [
    { label: t.best, value: `${best} ${msLabel}` },
    { label: t.average, value: `${avg} ${msLabel}` },
    { label: "MEDIAN", value: `${median} ${msLabel}` },
  ];

  statItems.forEach((item, idx) => {
    const cx = 28 + colW * idx + colW / 2;
    if (idx > 0) {
      ctx.strokeStyle = "rgba(51, 65, 85, 0.8)";
      ctx.beginPath();
      ctx.moveTo(28 + colW * idx, statsY + 14);
      ctx.lineTo(28 + colW * idx, statsY + statsH - 14);
      ctx.stroke();
    }
    ctx.fillStyle = "#94a3b8";
    ctx.font = `700 10px ${fontStack}`;
    ctx.textAlign = "center";
    ctx.fillText(item.label.toUpperCase(), cx, statsY + 26);

    ctx.fillStyle = "#f8fafc";
    ctx.font = `800 20px ${fontStack}`;
    ctx.fillText(item.value, cx, statsY + 54);
  });

  // Round breakdown with visual bars
  const roundsY = 308;
  ctx.fillStyle = "#94a3b8";
  ctx.font = `700 10px ${fontStack}`;
  ctx.textAlign = "left";
  ctx.fillText(t.roundBreakdown.toUpperCase(), 28, roundsY);

  const slotGap = 10;
  const slotW = (W - 56 - (rounds.length - 1) * slotGap) / rounds.length;
  const maxRound = Math.max(...rounds.map((r) => r.time), 1);

  rounds.forEach((r, i) => {
    const rx = 28 + i * (slotW + slotGap);
    const ry = roundsY + 12;
    const isBest = r.time === best;

    ctx.fillStyle = isBest ? "rgba(251, 191, 36, 0.14)" : "rgba(30, 41, 59, 0.55)";
    ctx.beginPath();
    ctx.roundRect(rx, ry, slotW, 92, 10);
    ctx.fill();
    ctx.strokeStyle = isBest ? "rgba(251, 191, 36, 0.58)" : "rgba(51, 65, 85, 0.7)";
    ctx.lineWidth = 1;
    ctx.stroke();

    // Mini proportional bar
    const barMaxH = 26;
    const barH = Math.max(8, Math.round((r.time / maxRound) * barMaxH));
    ctx.fillStyle = isBest ? "#fbbf24" : "#475569";
    ctx.beginPath();
    ctx.roundRect(rx + slotW / 2 - 12, ry + 12 + (barMaxH - barH), 24, barH, 4);
    ctx.fill();

    ctx.fillStyle = isBest ? "#fde047" : "#f8fafc";
    ctx.font = `800 15px ${fontStack}`;
    ctx.textAlign = "center";
    ctx.fillText(`${r.time}`, rx + slotW / 2, ry + 62);

    ctx.fillStyle = "#94a3b8";
    ctx.font = `500 10px ${fontStack}`;
    ctx.fillText(`#${i + 1} · ${msLabel}`, rx + slotW / 2, ry + 78);
  });

  // Note & watermark
  ctx.fillStyle = "#64748b";
  ctx.font = `400 11px ${fontStack}`;
  ctx.textAlign = "center";
  ctx.fillText(t.resultCardNote, W / 2, H - 34, W - 56);

  ctx.fillStyle = "#475569";
  ctx.font = `600 11px ${fontStack}`;
  ctx.fillText(SITE_URL, W / 2, H - 14);
}

export default function ResultsPanel({
  lang,
  t,
  rounds,
  avg,
  best,
  previousBestAvg = null,
  categoryLabel,
  categoryDesc,
  onPlayAgain,
}: ResultsPanelProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    cardRef.current?.focus({ preventScroll: true });
  }, []);

  const sortedTimes = [...rounds].map((r) => r.time).sort((a, b) => a - b);
  const median = sortedTimes[Math.floor(sortedTimes.length / 2)] ?? avg;
  const spread =
    sortedTimes.length > 1
      ? sortedTimes[sortedTimes.length - 1] - sortedTimes[0]
      : 0;
  const isPersonalBest =
    previousBestAvg !== null &&
    previousBestAvg !== undefined &&
    avg < previousBestAvg;

  const handleTwitterShare = () => {
    const tweetText = t.shareText.replace("{time}", String(avg));
    const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
      tweetText
    )}&url=${encodeURIComponent(SITE_URL)}`;
    window.open(twitterUrl, "_blank", "noopener,noreferrer");
  };

  const handleSaveImage = () => {
    const canvas = document.createElement("canvas");
    drawResultsCard(canvas, {
      avg,
      best,
      median,
      categoryLabel,
      rounds,
      t,
    });

    const filename = `reaction-time-${avg}ms.png`;
    const isMobile = navigator.maxTouchPoints > 0;

    if (isMobile) {
      canvas.toBlob(async (blob) => {
        if (!blob) return;
        const file = new File([blob], filename, { type: "image/png" });
        if (
          typeof navigator.share === "function" &&
          typeof navigator.canShare === "function" &&
          navigator.canShare({ files: [file] })
        ) {
          try {
            await navigator.share({ files: [file] });
            return;
          } catch (err) {
            if ((err as Error).name === "AbortError") return;
          }
        }
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.download = filename;
        link.href = url;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
      }, "image/png");
    } else {
      const link = document.createElement("a");
      link.download = filename;
      link.href = canvas.toDataURL("image/png");
      link.click();
    }
  };

  return (
    <div
      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl overflow-hidden"
      ref={cardRef}
      tabIndex={-1}
      role="region"
      aria-label={`${t.yourTime}: ${avg} ${t.ms}`}
    >
      {/* Top banner */}
      <div className="relative bg-slate-950 text-white p-6 sm:p-8 text-center overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(251,191,36,0.20),transparent_65%)]"
        />
        <div className="relative">
          <div className="inline-flex items-center gap-2 mb-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
              {t.yourTime}
            </p>
            {isPersonalBest && (
              <span className="inline-flex items-center rounded-full bg-amber-400/20 border border-amber-400/45 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-amber-300">
                PB
              </span>
            )}
          </div>
          <div className="text-6xl sm:text-7xl font-black tracking-tight tabular-nums mb-2">
            {avg}
            <span className="text-2xl sm:text-3xl font-medium text-amber-400 ml-1.5">
              {t.ms}
            </span>
          </div>
          <p className="inline-flex items-center rounded-full bg-amber-400/15 border border-amber-400/35 px-3.5 py-1 text-sm font-semibold text-amber-300">
            {categoryLabel}
          </p>
          <p className="text-sm text-slate-400 mt-2.5 max-w-md mx-auto">
            {categoryDesc}
          </p>
        </div>
      </div>

      {/* Stats grid: Best, Median, Spread */}
      <div className="grid grid-cols-3 divide-x divide-slate-100 dark:divide-slate-800 border-b border-slate-100 dark:border-slate-800">
        <div className="p-4 sm:p-5 text-center">
          <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">
            {t.best}
          </p>
          <p className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tabular-nums">
            {best}
            <span className="text-xs font-medium text-slate-400 ml-1">{t.ms}</span>
          </p>
        </div>
        <div className="p-4 sm:p-5 text-center">
          <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">
            Median
          </p>
          <p className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tabular-nums">
            {median}
            <span className="text-xs font-medium text-slate-400 ml-1">{t.ms}</span>
          </p>
        </div>
        <div className="p-4 sm:p-5 text-center">
          <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">
            Range
          </p>
          <p className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tabular-nums">
            ±{Math.round(spread / 2)}
            <span className="text-xs font-medium text-slate-400 ml-1">{t.ms}</span>
          </p>
        </div>
      </div>

      {/* Measurement context */}
      <div className="px-6 py-4 bg-slate-50/70 dark:bg-slate-900/50 border-b border-slate-100 dark:border-slate-800">
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed text-center">
          {t.resultNote}
        </p>
      </div>

      {/* Round breakdown */}
      <div className="p-6 border-b border-slate-100 dark:border-slate-800">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
          {t.roundBreakdown}
        </p>
        <div className="grid grid-cols-5 gap-2">
          {rounds.map((r, i) => {
            const isFastest = r.time === best;
            return (
              <div
                key={i}
                className={`rounded-xl p-2.5 sm:p-3 text-center border ${
                  isFastest
                    ? "bg-amber-50/90 dark:bg-amber-500/15 border-amber-400 dark:border-amber-400/50"
                    : "bg-slate-50 dark:bg-slate-800/60 border-slate-200/60 dark:border-slate-800"
                }`}
              >
                <p
                  className={`text-[11px] font-medium ${
                    isFastest
                      ? "text-amber-700 dark:text-amber-300"
                      : "text-slate-400 dark:text-slate-500"
                  }`}
                >
                  #{i + 1}
                </p>
                <p
                  className={`font-bold text-sm sm:text-base tabular-nums mt-0.5 ${
                    isFastest
                      ? "text-amber-900 dark:text-amber-200"
                      : "text-slate-900 dark:text-white"
                  }`}
                >
                  {r.time}
                </p>
                <p className="text-[11px] text-slate-400 dark:text-slate-500">
                  {t.ms}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Clean CTA hierarchy: single primary action + secondary action row */}
      <div className="p-6 space-y-3">
        <button
          type="button"
          onClick={onPlayAgain}
          className="w-full rounded-xl bg-amber-400 hover:bg-amber-300 active:bg-amber-500 text-slate-950 py-3.5 px-5 font-bold text-base shadow-sm shadow-amber-500/20 transition-colors"
        >
          {t.playAgain}
        </button>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <Link
            href={getLangPath(lang, "/challenge")}
            className="flex items-center justify-center gap-2 rounded-xl border border-amber-400/60 dark:border-amber-400/40 bg-amber-50/70 dark:bg-amber-400/10 text-amber-900 dark:text-amber-300 py-2.5 px-3 text-sm font-semibold hover:bg-amber-100/80 dark:hover:bg-amber-400/20 transition-colors text-center"
          >
            {challengeStrings(lang).practiceCTA}
          </Link>

          <button
            type="button"
            onClick={handleSaveImage}
            className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/70 text-slate-700 dark:text-slate-200 py-2.5 px-3 text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            <svg
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4 shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3"
              />
            </svg>
            {t.saveImage}
          </button>

          <button
            type="button"
            onClick={handleTwitterShare}
            className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/70 text-slate-700 dark:text-slate-200 py-2.5 px-3 text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="w-4 h-4 fill-current shrink-0"
            >
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.259 5.631 5.905-5.631Zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
            {t.shareOnTwitter}
          </button>
        </div>
      </div>
    </div>
  );
}
