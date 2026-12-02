"use client";
import { useEffect, useState } from "react";
import { Payload } from "@/lib/challenge/rules";
import { challengeUrl } from "@/lib/challenge/codec";
import { copyLink, nativeShare, shareText } from "@/lib/challenge/sharing";
import { trackEvent } from "@/lib/challenge/analytics";
import { challengeStrings } from "@/lib/challenge/strings";
import { Lang } from "@/lib/i18n";
export default function SharePanel({
  lang,
  payload,
  initialStatus = "",
}: {
  lang: Lang;
  payload: Payload;
  initialStatus?: string;
}) {
  const c = challengeStrings(lang);
  const [status, setStatus] = useState("");
  const [native, setNative] = useState(false);
  const [url, setUrl] = useState("");
  useEffect(() => {
    setUrl(challengeUrl(payload, location.origin, lang));
    setNative(typeof navigator.share === "function");
    setStatus(initialStatus);
  }, [payload, initialStatus, lang]);
  const fields = { mode: payload.mode, rulesVersion: 1 as const };
  return (
    <section
      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/60 p-4 space-y-3"
      aria-label={c.share}
    >
      <p className="text-sm text-slate-700 dark:text-slate-200 break-words">{shareText(payload, lang)}</p>
      <div className="flex flex-wrap gap-2">
        <button
          className="challenge-primary"
          disabled={!url}
          onClick={async () => {
            const result = await copyLink(url);
            setStatus(c[result]);
            if (result === "copied")
              trackEvent(
                payload.kind === "result"
                  ? "result_link_copied"
                  : "challenge_link_copied",
                fields,
              );
          }}
        >
          {c.copy}
        </button>
        {native && (
          <button
            className="challenge-secondary"
            onClick={async () => {
              trackEvent("share_attempt", fields);
              const result = await nativeShare(url, payload, lang);
              if (result === "cancelled") {
                setStatus("");
                trackEvent("share_cancelled", fields);
              } else {
                setStatus(c[result]);
                if (result === "shareResolved")
                  trackEvent("share_resolved", fields);
              }
            }}
          >
            {c.share}
          </button>
        )}
      </div>
      <label className="block text-xs text-slate-500 dark:text-slate-400">
        {c.link}
        <textarea
          readOnly
          value={url}
          onFocus={(e) => e.currentTarget.select()}
          className="mt-1 w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 p-2 text-sm break-all"
          rows={3}
        />
      </label>
      <p role="status" className="text-sm text-amber-800 dark:text-amber-400">
        {status}
      </p>
      <p className="text-xs text-slate-500 dark:text-slate-400">{c.shareHint}</p>
    </section>
  );
}
