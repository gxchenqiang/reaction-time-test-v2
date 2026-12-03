"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { TestRound } from "@/lib/stats";
import { Translations } from "@/lib/translations";
import { Lang, getLangPath } from "@/lib/i18n";
import { InputKind } from "@/lib/challenge/rules";
import { loadProfile, saveProfile } from "@/lib/challenge/storage";
import { copyLink, nativeShare } from "@/lib/challenge/sharing";
import { ModeUiStrings } from "@/lib/modes/types";
import {
  buildHomeChallengeInvite,
  formatEmojiShare,
  formatPhysicalComparison,
  getSmartNextStep,
} from "@/lib/modes/metrics";

interface ResultsPanelProps {
  t: Translations;
  lang: Lang;
  modeUi: ModeUiStrings;
  rounds: TestRound[];
  avg: number;
  best: number;
  inputKind: InputKind;
  hadEarly?: boolean;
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
    physicsLine,
    medianLabel,
    rounds,
    t,
  }: {
    avg: number;
    best: number;
    median: number;
    categoryLabel: string;
    physicsLine: string;
    medianLabel: string;
    rounds: TestRound[];
    t: Translations;
  },
) {
  const W = 640;
  const H = 480;
  canvas.width = W * 2;
  canvas.height = H * 2;
  canvas.style.width = `${W}px`;
  canvas.style.height = `${H}px`;

  const ctx = canvas.getContext("2d")!;
  const msLabel = t.ms;
  const fontStack =
    'Inter, -apple-system, BlinkMacSystemFont, "PingFang SC", system-ui, sans-serif';
  ctx.scale(2, 2);

  // Dark slate card background
  ctx.fillStyle = "#0f172a";
  ctx.fillRect(0, 0, W, H);

  // Subtle top radial glow
  const glow = ctx.createRadialGradient(W / 2, 0, 20, W / 2, 0, 340);
  glow.addColorStop(0, "rgba(16, 185, 129, 0.22)");
  glow.addColorStop(1, "rgba(15, 23, 42, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, 240);

  // Top emerald accent bar
  const accentGrad = ctx.createLinearGradient(0, 0, W, 0);
  accentGrad.addColorStop(0, "#10b981");
  accentGrad.addColorStop(1, "#34d399");
  ctx.fillStyle = accentGrad;
  ctx.fillRect(0, 0, W, 5);

  // Brand header badge
  ctx.fillStyle = "#10b981";
  ctx.beginPath();
  ctx.roundRect(28, 24, 24, 24, 6);
  ctx.fill();

  // Bolt inside badge
  ctx.fillStyle = "#ffffff";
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
  ctx.font = `900 72px ${fontStack}`;
  const avgStr = String(avg);
  const avgWidth = ctx.measureText(avgStr).width;
  ctx.font = `600 24px ${fontStack}`;
  const msWidth = ctx.measureText(msLabel).width;
  const totalW = avgWidth + 8 + msWidth;
  const startX = (W - totalW) / 2;

  ctx.textAlign = "left";
  ctx.font = `900 72px ${fontStack}`;
  ctx.fillStyle = "#ffffff";
  ctx.fillText(avgStr, startX, 128);

  ctx.font = `600 24px ${fontStack}`;
  ctx.fillStyle = "#34d399";
  ctx.fillText(msLabel, startX + avgWidth + 8, 128);

  // Category pill
  ctx.font = `700 14px ${fontStack}`;
  const pillTextW = ctx.measureText(categoryLabel).width;
  const pillW = Math.min(W - 64, pillTextW + 32);
  const pillX = (W - pillW) / 2;
  ctx.fillStyle = "rgba(16, 185, 129, 0.16)";
  ctx.beginPath();
  ctx.roundRect(pillX, 146, pillW, 28, 14);
  ctx.fill();
  ctx.strokeStyle = "rgba(52, 211, 153, 0.35)";
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.fillStyle = "#34d399";
  ctx.textAlign = "center";
  ctx.fillText(categoryLabel, W / 2, 165, pillW - 16);

  // Honest physical comparison line
  ctx.fillStyle = "#cbd5e1";
  ctx.font = `500 12px ${fontStack}`;
  ctx.fillText(physicsLine, W / 2, 194, W - 56);

  // 3-stat strip (Best / Average / Median)
  const statsY = 212;
  const statsH = 72;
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
    { label: medianLabel, value: `${median} ${msLabel}` },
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
    ctx.fillText(item.label.toUpperCase(), cx, statsY + 25, colW - 12);

    ctx.fillStyle = "#f8fafc";
    ctx.font = `800 19px ${fontStack}`;
    ctx.fillText(item.value, cx, statsY + 52, colW - 12);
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

    ctx.fillStyle = isBest ? "rgba(16, 185, 129, 0.14)" : "rgba(30, 41, 59, 0.55)";
    ctx.beginPath();
    ctx.roundRect(rx, ry, slotW, 90, 10);
    ctx.fill();
    ctx.strokeStyle = isBest ? "rgba(52, 211, 153, 0.55)" : "rgba(51, 65, 85, 0.7)";
    ctx.lineWidth = 1;
    ctx.stroke();

    const barMaxH = 24;
    const barH = Math.max(8, Math.round((r.time / maxRound) * barMaxH));
    ctx.fillStyle = isBest ? "#10b981" : "#475569";
    ctx.beginPath();
    ctx.roundRect(rx + slotW / 2 - 12, ry + 12 + (barMaxH - barH), 24, barH, 4);
    ctx.fill();

    ctx.fillStyle = isBest ? "#34d399" : "#f8fafc";
    ctx.font = `800 15px ${fontStack}`;
    ctx.textAlign = "center";
    ctx.fillText(`${r.time}`, rx + slotW / 2, ry + 60);

    ctx.fillStyle = "#94a3b8";
    ctx.font = `500 10px ${fontStack}`;
    ctx.fillText(`#${i + 1} · ${msLabel}`, rx + slotW / 2, ry + 76);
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
  modeUi,
  rounds,
  avg,
  best,
  inputKind,
  hadEarly = false,
  previousBestAvg = null,
  categoryLabel,
  categoryDesc,
  onPlayAgain,
}: ResultsPanelProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [nickname, setNickname] = useState("");
  const [nameError, setNameError] = useState(false);
  const [inviteUrl, setInviteUrl] = useState<string | null>(null);
  const [shareStatus, setShareStatus] = useState("");
  const [challengeStatus, setChallengeStatus] = useState("");

  useEffect(() => {
    cardRef.current?.focus({ preventScroll: true });
    setNickname(loadProfile());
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
  const pbGap =
    previousBestAvg !== null &&
    previousBestAvg !== undefined &&
    avg >= previousBestAvg
      ? avg - previousBestAvg
      : null;

  const physicsLine = formatPhysicalComparison(avg, lang);
  const roundTimes = rounds.map((r) => r.time);
  const canCreateChallenge =
    roundTimes.length === 5 &&
    roundTimes.every((v) => Number.isInteger(v) && v >= 0 && v < 5000);

  const nextStep = getSmartNextStep({
    source: "classic",
    avgMs: avg,
    lang,
    hadEarly,
    spreadMs: spread,
    isPersonalBest,
  });
  const nextCopy = modeUi.smartNextReasons[nextStep.reasonKey];

  const createCanvas = () => {
    const canvas = document.createElement("canvas");
    drawResultsCard(canvas, {
      avg,
      best,
      median,
      categoryLabel,
      physicsLine,
      medianLabel: modeUi.median,
      rounds,
      t,
    });
    return canvas;
  };

  const handleTwitterShare = () => {
    const tweetText = t.shareText.replace("{time}", String(avg));
    const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
      tweetText,
    )}&url=${encodeURIComponent(SITE_URL)}`;
    window.open(twitterUrl, "_blank", "noopener,noreferrer");
  };

  const handleSaveImage = () => {
    const canvas = createCanvas();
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

  const handleCopyImage = () => {
    const canvas = createCanvas();
    const filename = `reaction-time-${avg}ms.png`;
    canvas.toBlob(async (blob) => {
      if (!blob) return;
      try {
        if (
          typeof navigator.clipboard?.write === "function" &&
          typeof ClipboardItem !== "undefined"
        ) {
          await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
          setShareStatus(modeUi.imageCopied);
          return;
        }
      } catch {
        /* Fallback to PNG download below */
      }
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.download = filename;
      link.href = url;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      setShareStatus(modeUi.imageCopyFallback);
    }, "image/png");
  };

  const handleCopyEmoji = async () => {
    const text = formatEmojiShare({
      mode: "classic",
      avgMs: avg,
      bestMs: best,
      times: roundTimes,
      isPersonalBest,
      url: SITE_URL,
    });
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      /* Ignore clipboard error */
    }
    setShareStatus(modeUi.emojiCopied);
  };

  const handleCreateChallengeInvite = async () => {
    setNameError(false);
    setChallengeStatus("");
    try {
      const built = buildHomeChallengeInvite(
        roundTimes,
        inputKind,
        nickname,
        window.location.origin,
        lang,
      );
      if (!built) {
        setChallengeStatus(modeUi.challengeUnavailable);
        return;
      }
      saveProfile(built.payload.target.n);
      setInviteUrl(built.url);
      if (typeof navigator.share === "function" && navigator.maxTouchPoints > 0) {
        const res = await nativeShare(built.url, built.payload, lang);
        if (res === "shareResolved") {
          setChallengeStatus(modeUi.challengeLinkCopied);
          return;
        }
        if (res === "cancelled") return;
      }
      const copied = await copyLink(built.url);
      setChallengeStatus(
        copied === "copied" ? modeUi.challengeLinkCopied : modeUi.challengeOpenLink,
      );
    } catch {
      setNameError(true);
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
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(16,185,129,0.22),transparent_65%)]"
        />
        <div className="relative">
          <div className="inline-flex items-center gap-2 mb-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
              {t.yourTime}
            </p>
            {isPersonalBest && (
              <span className="inline-flex items-center rounded-full bg-emerald-500/20 border border-emerald-400/40 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                {modeUi.newPb}
              </span>
            )}
          </div>
          <div className="text-6xl sm:text-7xl font-black tracking-tight tabular-nums mb-2">
            {avg}
            <span className="text-2xl sm:text-3xl font-medium text-emerald-400 ml-1.5">
              {t.ms}
            </span>
          </div>
          <p className="inline-flex items-center rounded-full bg-emerald-500/15 border border-emerald-500/30 px-3.5 py-1 text-sm font-semibold text-emerald-300">
            {categoryLabel}
          </p>
          <p className="text-sm text-slate-400 mt-2.5 max-w-md mx-auto">
            {categoryDesc}
          </p>
          <p className="text-xs text-slate-300 mt-2.5 max-w-md mx-auto">
            {physicsLine}
          </p>
          {pbGap !== null && pbGap > 0 && pbGap <= 30 && (
            <p className="mt-2 text-xs font-semibold text-amber-300">
              {modeUi.pbGap.replace("{delta}", String(pbGap))}
            </p>
          )}
        </div>
      </div>

      {/* Stats grid: Best, Median, Range */}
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
            {modeUi.median}
          </p>
          <p className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tabular-nums">
            {median}
            <span className="text-xs font-medium text-slate-400 ml-1">{t.ms}</span>
          </p>
        </div>
        <div className="p-4 sm:p-5 text-center">
          <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">
            {modeUi.range}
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
                    ? "bg-emerald-50/80 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-700/70"
                    : "bg-slate-50 dark:bg-slate-800/60 border-slate-200/60 dark:border-slate-800"
                }`}
              >
                <p
                  className={`text-[11px] font-medium ${
                    isFastest
                      ? "text-emerald-700 dark:text-emerald-400"
                      : "text-slate-400 dark:text-slate-500"
                  }`}
                >
                  #{i + 1}
                </p>
                <p
                  className={`font-bold text-sm sm:text-base tabular-nums mt-0.5 ${
                    isFastest
                      ? "text-emerald-700 dark:text-emerald-300"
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

      {/* Actions: Play Again + 1-Click Friend Challenge + Share Row + Smart Next Step */}
      <div className="p-6 space-y-4">
        <button
          type="button"
          onClick={onPlayAgain}
          className="w-full rounded-xl bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white py-3.5 px-5 font-bold text-base shadow-sm shadow-emerald-600/20 transition-colors"
        >
          {t.playAgain}
        </button>

        {/* Zero-friction 1-click Home -> Friend Challenge */}
        <div className="rounded-xl border border-emerald-300/80 dark:border-emerald-800/80 bg-emerald-50/60 dark:bg-emerald-950/25 p-4 space-y-3">
          <div>
            <p className="text-sm font-bold text-slate-900 dark:text-white">
              {modeUi.challengeWithScore}
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
              {modeUi.challengeDesc}
            </p>
          </div>
          {canCreateChallenge ? (
            <div className="flex flex-col sm:flex-row gap-2">
              <label className="sr-only" htmlFor="home-challenge-name">
                {modeUi.challengeNicknameLabel}
              </label>
              <input
                id="home-challenge-name"
                type="text"
                maxLength={20}
                value={nickname}
                onChange={(e) => {
                  setNickname(e.target.value);
                  setNameError(false);
                }}
                placeholder={modeUi.challengeNicknamePlaceholder}
                className="flex-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-white"
              />
              <button
                type="button"
                onClick={handleCreateChallengeInvite}
                className="shrink-0 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 px-4 py-2 text-sm font-bold transition-colors"
              >
                {modeUi.challengeCreateCopy}
              </button>
            </div>
          ) : (
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {modeUi.challengeUnavailable}
            </p>
          )}
          {nameError && (
            <p role="alert" className="text-xs font-medium text-rose-600 dark:text-rose-400">
              {modeUi.challengeNicknameError}
            </p>
          )}
          {challengeStatus && (
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span role="status" className="font-semibold text-emerald-700 dark:text-emerald-400">
                {challengeStatus}
              </span>
              {inviteUrl && (
                <a
                  href={inviteUrl}
                  className="font-semibold text-blue-700 dark:text-amber-300 underline underline-offset-4"
                >
                  {modeUi.challengeOpenLink}
                </a>
              )}
            </div>
          )}
        </div>

        {/* Share buttons: Copy Image, Save Image, Copy Emoji, Share on X */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          <button
            type="button"
            onClick={handleCopyImage}
            className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/70 text-slate-700 dark:text-slate-200 py-2.5 px-3 text-xs sm:text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            {modeUi.copyImage}
          </button>

          <button
            type="button"
            onClick={handleSaveImage}
            className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/70 text-slate-700 dark:text-slate-200 py-2.5 px-3 text-xs sm:text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            {t.saveImage}
          </button>

          <button
            type="button"
            onClick={handleCopyEmoji}
            className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/70 text-slate-700 dark:text-slate-200 py-2.5 px-3 text-xs sm:text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            {modeUi.copyEmoji}
          </button>

          <button
            type="button"
            onClick={handleTwitterShare}
            className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/70 text-slate-700 dark:text-slate-200 py-2.5 px-3 text-xs sm:text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            {t.shareOnTwitter}
          </button>
        </div>

        {shareStatus && (
          <p role="status" className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
            {shareStatus}
          </p>
        )}

        {/* Smart next-step contextual recommendation */}
        <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              {modeUi.smartNextLabel}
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
  );
}
