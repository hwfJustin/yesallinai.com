import { Route, SlidersHorizontal, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { getDictionary } from "@/lib/i18n";
import { getRequestLocale } from "@/lib/i18n-server";

const policies = [
  ["Quality first", "Route difficult reasoning and coding prompts to the highest-ranked model."],
  ["Cost guardrail", "Use open and lower-cost models until confidence or task class requires escalation."],
  ["Latency lane", "Prefer fast models for chat, extraction, and autocomplete workloads."]
];

const policyIcons: LucideIcon[] = [Route, SlidersHorizontal, Zap];

export default async function RouterPage() {
  const locale = await getRequestLocale();
  const t = getDictionary(locale);

  return (
    <PageShell title={t.pages.routerTitle} eyebrow={t.nav.router} description={t.pages.routerDescription}>
      <div className="grid gap-4 lg:grid-cols-3">
        {policies.map(([title, body], index) => {
          const Icon = policyIcons[index];
          return (
            <div key={title} className="rounded-lg border border-line bg-white p-6 shadow-soft">
              <Icon size={22} className="text-brand" />
              <div className="mt-4 font-semibold">{title}</div>
              <p className="mt-2 text-sm leading-6 text-ink/65">{body}</p>
            </div>
          );
        })}
      </div>
    </PageShell>
  );
}
