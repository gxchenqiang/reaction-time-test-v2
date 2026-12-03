import ToolPageShell from "@/components/tools/ToolPageShell";
import F1ReactionTest from "@/components/tools/F1ReactionTest";
import { toolMetadata } from "@/lib/modes/seo";
import { t } from "@/lib/translations";

export const metadata = toolMetadata("en", "/f1-reaction-time-test");

export default function F1ReactionTimeTestPage() {
  return (
    <ToolPageShell lang="en" slug="/f1-reaction-time-test">
      <F1ReactionTest lang="en" t={t("en")} />
    </ToolPageShell>
  );
}
