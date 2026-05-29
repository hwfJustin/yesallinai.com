import { BenchmarkTable } from "@/components/benchmark-table";
import { PageShell } from "@/components/page-shell";
import { benchmarks } from "@/lib/data";
import { getDictionary } from "@/lib/i18n";
import { getRequestLocale } from "@/lib/i18n-server";

export default async function BenchmarksPage() {
  const locale = await getRequestLocale();
  const t = getDictionary(locale);

  return (
    <PageShell title={t.pages.benchmarksTitle} eyebrow={t.nav.benchmarks} description={t.pages.benchmarksDescription}>
      <div className="mb-6 grid gap-3 md:grid-cols-3">
        {["Reasoning", "Coding", "Math", "Vision", "Knowledge", "Agentic"].map((category) => (
          <div key={category} className="rounded-lg border border-line bg-white p-5">
            <div className="font-semibold">{category}</div>
            <div className="mt-2 text-sm text-ink/60">Filtered benchmark family</div>
          </div>
        ))}
      </div>
      <BenchmarkTable benchmarks={benchmarks} />
    </PageShell>
  );
}
