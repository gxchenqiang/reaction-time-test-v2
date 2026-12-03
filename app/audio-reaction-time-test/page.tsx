import ToolPageShell from "@/components/tools/ToolPageShell";
import AudioReactionTest from "@/components/tools/AudioReactionTest";
import { toolMetadata } from "@/lib/modes/seo";
import { t } from "@/lib/translations";

export const metadata = toolMetadata("en", "/audio-reaction-time-test");

export default function AudioReactionTimeTestPage() {
  return (
    <ToolPageShell lang="en" slug="/audio-reaction-time-test">
      <AudioReactionTest lang="en" t={t("en")} />
    </ToolPageShell>
  );
}
