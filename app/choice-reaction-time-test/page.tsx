import ToolPageShell from "@/components/tools/ToolPageShell";
import ChoiceReactionTest from "@/components/tools/ChoiceReactionTest";
import { toolMetadata } from "@/lib/modes/seo";
import { t } from "@/lib/translations";

export const metadata = toolMetadata("en", "/choice-reaction-time-test");

export default function ChoiceReactionTimeTestPage() {
  return (
    <ToolPageShell lang="en" slug="/choice-reaction-time-test">
      <ChoiceReactionTest lang="en" t={t("en")} />
    </ToolPageShell>
  );
}
