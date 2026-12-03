import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isValidLang, SUPPORTED_LANGS } from "@/lib/i18n";
import { toolMetadata } from "@/lib/modes/seo";
import { t } from "@/lib/translations";
import ToolPageShell from "@/components/tools/ToolPageShell";
import AudioReactionTest from "@/components/tools/AudioReactionTest";

type Props = { params: Promise<{ lang: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return SUPPORTED_LANGS.filter((lang) => lang !== "en").map((lang) => ({
    lang,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  return isValidLang(lang) && lang !== "en"
    ? toolMetadata(lang, "/audio-reaction-time-test")
    : {};
}

export default async function LocalizedAudioReactionTimeTestPage({ params }: Props) {
  const { lang } = await params;
  if (!isValidLang(lang) || lang === "en") notFound();
  return (
    <ToolPageShell lang={lang} slug="/audio-reaction-time-test">
      <AudioReactionTest lang={lang} t={t(lang)} />
    </ToolPageShell>
  );
}
