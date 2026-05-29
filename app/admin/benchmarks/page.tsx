import { BenchmarkTable } from "@/components/benchmark-table";
import { PageShell } from "@/components/page-shell";
import { benchmarks } from "@/lib/data";

export default function AdminBenchmarksPage() {
  return (
    <PageShell title="Benchmark Management" eyebrow="Admin" description="Manage evaluation suites, scores, source links, and publication status.">
      <div className="mb-5 flex flex-wrap gap-3">
        <button className="rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white">New benchmark</button>
        <button className="rounded-md border border-line bg-white px-4 py-2 text-sm font-semibold">Upload scores</button>
      </div>
      <BenchmarkTable benchmarks={benchmarks} />
    </PageShell>
  );
}
