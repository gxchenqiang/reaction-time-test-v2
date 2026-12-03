"use client";

import { useState } from "react";
import { Lang } from "@/lib/i18n";
import { Translations } from "@/lib/translations";
import { modeBundle } from "@/lib/modes/registry";
import {
  EmojiShareInput,
  formatEmojiShare,
  formatPhysicalComparison,
} from "@/lib/modes/metrics";
import { canonicalUrl } from "@/lib/seo";

export interface ToolShareStat {
  label: string;
  value: string;
}

interface ToolShareBarProps {
  lang: Lang;
  t: Translations;
  toolSlug: string;
  cardTitle: string;
  heroValue: string;
  heroUnit: string;
  badgeText: string;
  heroMsForPhysics: number | null;
  stats: ToolShareStat[];
  roundChips?: { label: string; value: string; highlight?: boolean }[];
  emojiInput: EmojiShareInput;
  tweetText: string;
  filenameSlug: string;
}

function drawToolCard(
  canvas: HTMLCanvasElement,
  {
    cardTitle,
    heroValue,
    heroUnit,
    badgeText,
    physicsLine,
    stats,
    roundChips,
    noteText,
    urlLabel,
  }: {
    cardTitle: string;
    heroValue: string;
    heroUnit: string;
    badgeText: string;
    physicsLine: string;
    stats: ToolShareStat[];
    roundChips?: { label: string; value: string; highlight?: boolean }[];
    noteText: string;
    urlLabel: string;
  },
) {
  const W = 640;
  const H = 480;
  canvas.width = W * 2;
  canvas.height = H * 2;
  canvas.style.width = `${W}px`;
  canvas.style.height = `${H}px`;

  const ctx = canvas.getContext("2d")!;
  const fontStack =
    'Inter, -apple-system, BlinkMacSystemFont, "PingFang SC", system-ui, sans-serif';
  ctx.scale(2, 2);

  ctx.fillStyle = "#0f172a";
  ctx.fillRect(0, 0, W, H);

  const glow = ctx.createRadialGradient(W / 2, 0, 20, W / 2, 0, 340);
  glow.addColorStop(0, "rgba(16, 185, 129, 0.22)");
  glow.addColorStop(1, "rgba(15, 23, 42, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, 240);

  const accentGrad = ctx.createLinearGradient(0, 0, W, 0);
  accentGrad.addColorStop(0, "#10b981");
  accentGrad.addColorStop(1, "#34d399");
  ctx.fillStyle = accentGrad;
  ctx.fillRect(0, 0, W, 5);

  ctx.fillStyle = "#10b981";
  ctx.beginPath();
  ctx.roundRect(28, 24, 24, 24, 6);
  ctx.fill();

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
  ctx.fillText(cardTitle.toUpperCase(), W - 28, 40, 260);

  ctx.font = `900 72px ${fontStack}`;
  const valW = ctx.measureText(heroValue).width;
  ctx.font = `600 24px ${fontStack}`;
  const unitW = heroUnit ? ctx.measureText(heroUnit).width : 0;
  const totalW = valW + (heroUnit ? 8 + unitW : 0);
  const startX = (W - totalW) / 2;

  ctx.textAlign = "left";
  ctx.font = `900 72px ${fontStack}`;
  ctx.fillStyle = "#ffffff";
  ctx.fillText(heroValue, startX, 130);

  if (heroUnit) {
    ctx.font = `600 24px ${fontStack}`;
    ctx.fillStyle = "#34d399";
    ctx.fillText(heroUnit, startX + valW + 8, 130);
  }

  ctx.font = `700 14px ${fontStack}`;
  const pillTextW = ctx.measureText(badgeText).width;
  const pillW = Math.min(W - 64, pillTextW + 32);
  const pillX = (W - pillW) / 2;
  ctx.fillStyle = "rgba(16, 185, 129, 0.16)";
  ctx.beginPath();
  ctx.roundRect(pillX, 148, pillW, 30, 15);
  ctx.fill();
  ctx.strokeStyle = "rgba(52, 211, 153, 0.35)";
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.fillStyle = "#34d399";
  ctx.textAlign = "center";
  ctx.fillText(badgeText, W / 2, 168, pillW - 16);

  if (physicsLine) {
    ctx.fillStyle = "#cbd5e1";
    ctx.font = `500 12px ${fontStack}`;
    ctx.fillText(physicsLine, W / 2, 198, W - 56);
  }

  const statsY = 216;
  const statsH = 74;
  ctx.fillStyle = "rgba(30, 41, 59, 0.65)";
  ctx.beginPath();
  ctx.roundRect(28, statsY, W - 56, statsH, 14);
  ctx.fill();
  ctx.strokeStyle = "rgba(51, 65, 85, 0.8)";
  ctx.stroke();

  const cols = Math.max(1, stats.length);
  const colW = (W - 56) / cols;
  stats.forEach((item, idx) => {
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
    ctx.fillText(item.label.toUpperCase(), cx, statsY + 26, colW - 12);

    ctx.fillStyle = "#f8fafc";
    ctx.font = `800 19px ${fontStack}`;
    ctx.fillText(item.value, cx, statsY + 54, colW - 12);
  });

  if (roundChips && roundChips.length > 0) {
    const chips = roundChips.slice(0, 5);
    const ry = 316;
    const gap = 10;
    const slotW = (W - 56 - (chips.length - 1) * gap) / chips.length;
    chips.forEach((chip, idx) => {
      const rx = 28 + idx * (slotW + gap);
      ctx.fillStyle = chip.highlight
        ? "rgba(16, 185, 129, 0.14)"
        : "rgba(30, 41, 59, 0.55)";
      ctx.beginPath();
      ctx.roundRect(rx, ry, slotW, 82, 10);
      ctx.fill();
      ctx.strokeStyle = chip.highlight
        ? "rgba(52, 211, 153, 0.55)"
        : "rgba(51, 65, 85, 0.7)";
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.fillStyle = chip.highlight ? "#34d399" : "#f8fafc";
      ctx.font = `800 16px ${fontStack}`;
      ctx.textAlign = "center";
      ctx.fillText(chip.value, rx + slotW / 2, ry + 40, slotW - 10);

      ctx.fillStyle = "#94a3b8";
      ctx.font = `500 11px ${fontStack}`;
      ctx.fillText(chip.label, rx + slotW / 2, ry + 64, slotW - 10);
    });
  }

  ctx.fillStyle = "#64748b";
  ctx.font = `400 11px ${fontStack}`;
  ctx.textAlign = "center";
  ctx.fillText(noteText, W / 2, H - 34, W - 56);

  ctx.fillStyle = "#475569";
  ctx.font = `600 11px ${fontStack}`;
  ctx.fillText(urlLabel, W / 2, H - 14);
}

export default function ToolShareBar({
  lang,
  t,
  toolSlug,
  cardTitle,
  heroValue,
  heroUnit,
  badgeText,
  heroMsForPhysics,
  stats,
  roundChips,
  emojiInput,
  tweetText,
  filenameSlug,
}: ToolShareBarProps) {
  const { ui } = modeBundle(lang);
  const [status, setStatus] = useState("");
  const pageUrl = canonicalUrl(lang, toolSlug);
  const physicsLine =
    heroMsForPhysics !== null ? formatPhysicalComparison(heroMsForPhysics, lang) : "";

  const createCanvasBlob = (): Promise<Blob | null> => {
    const canvas = document.createElement("canvas");
    drawToolCard(canvas, {
      cardTitle,
      heroValue,
      heroUnit,
      badgeText,
      physicsLine,
      stats,
      roundChips,
      noteText: ui.shareCardHint,
      urlLabel: pageUrl.replace(/^https?:\/\//, ""),
    });
    return new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
  };

  const triggerDownload = (blob: Blob) => {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.download = `${filenameSlug}.png`;
    link.href = url;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleSaveImage = async () => {
    const blob = await createCanvasBlob();
    if (!blob) return;
    const isMobile = navigator.maxTouchPoints > 0;
    if (isMobile) {
      const file = new File([blob], `${filenameSlug}.png`, { type: "image/png" });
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
    }
    triggerDownload(blob);
  };

  const handleCopyImage = async () => {
    const blob = await createCanvasBlob();
    if (!blob) return;
    try {
      if (
        typeof navigator.clipboard?.write === "function" &&
        typeof ClipboardItem !== "undefined"
      ) {
        await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
        setStatus(ui.imageCopied);
        return;
      }
    } catch {
      /* Fallback to download below */
    }
    triggerDownload(blob);
    setStatus(ui.imageCopyFallback);
  };

  const handleCopyEmoji = async () => {
    const text = formatEmojiShare({ ...emojiInput, url: pageUrl });
    try {
      await navigator.clipboard.writeText(text);
      setStatus(ui.emojiCopied);
    } catch {
      setStatus(ui.emojiCopied);
    }
  };

  const handleTwitterShare = () => {
    const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
      tweetText,
    )}&url=${encodeURIComponent(pageUrl)}`;
    window.open(twitterUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="space-y-2.5">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <button
          type="button"
          onClick={handleCopyImage}
          className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 py-2.5 px-3 text-xs sm:text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
        >
          {ui.copyImage}
        </button>
        <button
          type="button"
          onClick={handleSaveImage}
          className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 py-2.5 px-3 text-xs sm:text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
        >
          {t.saveImage}
        </button>
        <button
          type="button"
          onClick={handleCopyEmoji}
          className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 py-2.5 px-3 text-xs sm:text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
        >
          {ui.copyEmoji}
        </button>
        <button
          type="button"
          onClick={handleTwitterShare}
          className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 py-2.5 px-3 text-xs sm:text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
        >
          {t.shareOnTwitter}
        </button>
      </div>
      {status && (
        <p role="status" className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
          {status}
        </p>
      )}
    </div>
  );
}
