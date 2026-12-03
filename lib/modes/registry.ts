import { Lang } from "../i18n";
import { ModeLocaleBundle, ToolPageContentData, ToolSlug } from "./types";
import { en } from "./locales/en";
import { zh } from "./locales/zh";
import { ko } from "./locales/ko";
import { ja } from "./locales/ja";
import { de } from "./locales/de";
import { fr } from "./locales/fr";
import { vi } from "./locales/vi";

export const TOOL_SLUGS: readonly ToolSlug[] = [
  "/f1-reaction-time-test",
  "/audio-reaction-time-test",
  "/choice-reaction-time-test",
] as const;

export const MODE_BUNDLES: Record<Lang, ModeLocaleBundle> = {
  en,
  zh,
  ko,
  ja,
  de,
  fr,
  vi,
};

export function modeBundle(lang: Lang): ModeLocaleBundle {
  return MODE_BUNDLES[lang] ?? MODE_BUNDLES.en;
}

export function getToolData(lang: Lang, slug: ToolSlug): ToolPageContentData {
  return modeBundle(lang).tools[slug];
}

export function isToolSlug(path: string): path is ToolSlug {
  return TOOL_SLUGS.includes(path as ToolSlug);
}
