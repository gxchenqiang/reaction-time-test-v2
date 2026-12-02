import { Mode, Snapshot } from "@/lib/challenge/rules";
import { compare } from "@/lib/challenge/scoring";
import { challengeStrings } from "@/lib/challenge/strings";
import { Lang } from "@/lib/i18n";
import { Score } from "./Scoreboard";
export default function ResultComparison({
  lang,
  mode,
  target,
  challenger,
}: {
  lang: Lang;
  mode: Mode;
  target: Snapshot;
  challenger: Snapshot;
}) {
  const c = challengeStrings(lang);
  const result = compare(
    { mode, rv: 1, score: target },
    { mode, rv: 1, score: challenger },
  );
  const sameName = target.n === challenger.n;
  const a = sameName ? `${target.n} (${c.original})` : target.n;
  const b = sameName ? `${challenger.n} (${c.challenger})` : challenger.n;
  return (
    <section
      className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-3"
      aria-live="polite"
    >
      <h2 className="font-bold text-lg text-slate-900 dark:text-white break-words">{c.vs(a, b)}</h2>
      <div className="grid grid-cols-2 divide-x divide-slate-200 dark:divide-slate-800">
        <Score lang={lang} mode={mode} score={target} label={a} />
        <Score lang={lang} mode={mode} score={challenger} label={b} />
      </div>
      <p className="text-xl font-black text-slate-900 dark:text-white">
        {result.reason === "not_comparable"
          ? c.notComparable
          : result.reason === "tie"
            ? c.tie
            : c.wins(result.winner === "a" ? a : b)}
      </p>
      <p className="text-sm text-slate-600 dark:text-slate-300">
        {result.reason === "faster"
          ? c.faster(result.difference)
          : result.reason === "more_correct"
            ? c.moreCorrect(result.difference)
            : result.reason === "tie"
              ? c.tieReason
              : ""}
      </p>
      <p className="text-xs text-slate-500 dark:text-slate-400">
        {c.input(target.i)} · {c.input(challenger.i)}
      </p>
      {target.i !== challenger.i && (
        <p className="text-sm text-slate-600 dark:text-slate-300">{c.differentInput}</p>
      )}
    </section>
  );
}
