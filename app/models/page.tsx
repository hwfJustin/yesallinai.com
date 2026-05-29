import { ModelTable } from "@/components/model-table";
import { PageShell } from "@/components/page-shell";
import { models, rankBy } from "@/lib/data";
import { getDictionary } from "@/lib/i18n";
import { getRequestLocale } from "@/lib/i18n-server";

export default async function ModelsPage() {
  const locale = await getRequestLocale();
  const t = getDictionary(locale);

  return (
    <PageShell title={t.pages.modelsTitle} eyebrow={t.nav.models} description={t.pages.modelsDescription}>
      <div className="mb-6 grid metric-grid gap-3">
        {["Frontier", "Open", "Coding", "Vision", "Reasoning"].map((type) => (
          <div key={type} className="rounded-lg border border-line bg-white p-4">
            <div className="text-2xl font-semibold">{models.filter((model) => model.type === type).length}</div>
            <div className="text-sm text-ink/60">{type} models</div>
          </div>
        ))}
      </div>
      <ModelTable models={rankBy("score")} />
    </PageShell>
  );
}
