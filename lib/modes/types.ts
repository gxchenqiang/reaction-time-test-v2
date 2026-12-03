import { Lang } from "../i18n";

export type ToolSlug =
  | "/f1-reaction-time-test"
  | "/audio-reaction-time-test"
  | "/choice-reaction-time-test";

export type ChoiceSubmode = "standard" | "stroop";
export type ChoiceColor = "red" | "blue" | "green" | "amber";

export interface ChoiceTrial {
  submode: ChoiceSubmode;
  targetColor: ChoiceColor;
  wordColor?: ChoiceColor;
  congruent: boolean;
  outcome: "hit" | "wrong" | "early" | "timeout";
  timeMs: number | null;
}

export interface F1StartRecord {
  timeMs: number | null;
  jumpStart: boolean;
}

export interface ToolSource {
  title: string;
  url: string;
}

export interface ToolFaq {
  q: string;
  a: string;
}

export interface ToolSection {
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface ToolInteractiveCopy {
  modeSingle?: string;
  modeSeries?: string;
  standardLabel?: string;
  stroopLabel?: string;
  stroopHint?: string;
  standardHint?: string;
  testSound?: string;
  soundReadyHint?: string;
  closeEyesHint?: string;
  idleTitle: string;
  idleDesc: string;
  waitingTitle: string;
  waitingDesc: string;
  goTitle: string;
  goDesc: string;
  earlyTitle: string;
  earlyDesc: string;
  wrongTitle?: string;
  timeoutTitle?: string;
  interruptedTitle: string;
  interruptedDesc: string;
  startButton: string;
  playAgainButton: string;
  roundLabel: string;
  bestLabel: string;
  averageLabel: string;
  medianLabel: string;
  accuracyLabel?: string;
  jumpStartsLabel?: string;
  earlyLabel?: string;
  wrongLabel?: string;
  distanceLabel?: string;
  congruentLabel?: string;
  incongruentLabel?: string;
  interferenceLabel?: string;
  audioVsVisualTitle?: string;
  audioFasterText?: string;
  audioSlowerText?: string;
  audioEqualText?: string;
  noVisualBaselineText?: string;
  takeVisualTestCta?: string;
  colorNames?: Record<ChoiceColor, string>;
}

export interface ToolPageContentData {
  slug: ToolSlug;
  navLabel: string;
  shortSummary: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  interactive: ToolInteractiveCopy;
  sections: ToolSection[];
  sources: ToolSource[];
  faqs: ToolFaq[];
}

export type SmartNextReason =
  | "early_control"
  | "pb_challenge"
  | "high_spread"
  | "try_f1"
  | "try_audio"
  | "try_choice"
  | "try_visual";

export interface ModeDockLabels {
  ariaLabel: string;
  classic: string;
  f1: string;
  audio: string;
  choice: string;
  challenge: string;
  reflex: string;
}

export interface ModeUiStrings {
  discoverTitle: string;
  discoverSubtitle: string;
  soundOn: string;
  soundOff: string;
  autoNext: string;
  autoNextOn: string;
  autoNextCountdown: string;
  median: string;
  range: string;
  copyImage: string;
  imageCopied: string;
  imageCopyFallback: string;
  copyEmoji: string;
  emojiCopied: string;
  challengeWithScore: string;
  challengeDesc: string;
  challengeNicknameLabel: string;
  challengeNicknamePlaceholder: string;
  challengeNicknameError: string;
  challengeCreateCopy: string;
  challengeLinkCopied: string;
  challengeOpenLink: string;
  challengeUnavailable: string;
  pbGap: string;
  newPb: string;
  estRefreshRate: string;
  smartNextLabel: string;
  smartNextReasons: Record<SmartNextReason, { title: string; cta: string }>;
  shareCardHint: string;
  homeLinkLabel: string;
}

export interface ModeLocaleBundle {
  lang: Lang;
  dock: ModeDockLabels;
  ui: ModeUiStrings;
  tools: Record<ToolSlug, ToolPageContentData>;
}
