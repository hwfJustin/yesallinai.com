import { Code2 } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { getDictionary } from "@/lib/i18n";
import { getRequestLocale } from "@/lib/i18n-server";

export default async function ApiDocsPage() {
  const locale = await getRequestLocale();
  const t = getDictionary(locale);

  return (
    <PageShell title={t.pages.apiTitle} eyebrow={t.nav.api} description={t.pages.apiDescription}>
      <div className="grid gap-4">
        {["GET /api/models", "GET /api/models/:id", "GET /api/benchmarks", "GET /api/leaderboards", "GET /api/news", "GET /api/crawl-runs"].map((endpoint) => (
          <div key={endpoint} className="flex items-center gap-3 rounded-lg border border-line bg-white p-5 shadow-soft">
            <Code2 size={18} className="text-brand" />
            <code className="text-sm font-semibold">{endpoint}</code>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
