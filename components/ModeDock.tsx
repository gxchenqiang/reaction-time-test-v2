import Link from "next/link";
import { Lang, getLangPath } from "@/lib/i18n";
import { modeBundle } from "@/lib/modes/registry";

interface ModeDockProps {
  lang: Lang;
  activePath: string;
  className?: string;
}

export default function ModeDock({
  lang,
  activePath,
  className = "",
}: ModeDockProps) {
  const { dock } = modeBundle(lang);

  const items: { path: string; label: string; badge?: string }[] = [
    { path: "", label: dock.classic },
    { path: "/f1-reaction-time-test", label: dock.f1 },
    { path: "/audio-reaction-time-test", label: dock.audio },
    { path: "/choice-reaction-time-test", label: dock.choice },
    ...(lang === "en" ? [{ path: "/reflex-test", label: dock.reflex }] : []),
    { path: "/challenge", label: dock.challenge },
  ];

  return (
    <nav
      aria-label={dock.ariaLabel}
      data-testid="mode-dock"
      className={`w-full max-w-full min-w-0 ${className}`}
    >
      <div className="flex flex-nowrap sm:flex-wrap items-center sm:justify-center gap-1.5 sm:gap-2 overflow-x-auto pb-1">
        {items.map((item) => {
          const isActive = activePath === item.path;
          const href = getLangPath(lang, item.path);
          return (
            <Link
              key={item.path || "home"}
              href={href}
              aria-current={isActive ? "page" : undefined}
              className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 text-xs sm:text-sm font-semibold border transition-colors ${
                isActive
                  ? "bg-slate-900 text-white border-slate-900 dark:bg-emerald-500 dark:text-slate-950 dark:border-emerald-400 shadow-sm"
                  : "bg-white/90 text-slate-700 border-slate-200/90 hover:border-emerald-400/70 hover:text-slate-900 dark:bg-slate-900/80 dark:text-slate-300 dark:border-slate-800 dark:hover:border-emerald-500/50 dark:hover:text-white"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
