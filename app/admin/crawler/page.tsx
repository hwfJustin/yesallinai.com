import { Play, RefreshCcw } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { crawlSources } from "@/lib/crawl-config";
import { hasDatabaseUrl, prisma } from "@/lib/prisma";

export default async function AdminCrawlerPage() {
  const [runs, candidates] = hasDatabaseUrl()
    ? await Promise.all([
        prisma.crawlRun.findMany({ orderBy: { startedAt: "desc" }, take: 8, include: { source: true } }),
        prisma.reviewCandidate.findMany({ orderBy: { createdAt: "desc" }, take: 10, include: { source: true } })
      ])
    : [[], []];
  const runRows = runs as Array<{ id: string; status: string; recordsFound: number; message: string | null; startedAt: Date; source: { id: string; name: string } }>;
  const candidateRows = candidates as Array<{ id: string; entityType: string; title: string; status: string; confidence: unknown; sourceUrl: string | null; source: { id: string; name: string } }>;

  return (
    <PageShell title="Crawler Jobs" eyebrow="Admin" description="Run source adapters, capture raw snapshots, normalize data, and queue changes for review.">
      <div className="mb-6 flex flex-wrap gap-3">
        <button className="inline-flex items-center gap-2 rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white"><Play size={16} /> Run all</button>
        <button className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-4 py-2 text-sm font-semibold"><RefreshCcw size={16} /> Refresh status</button>
      </div>
      <div className="mb-6 grid gap-4 lg:grid-cols-3">
        {[
          ["Source adapters", crawlSources.length],
          ["Pending candidates", candidateRows.filter((item) => item.status === "PENDING").length],
          ["Recent crawl runs", runRows.length]
        ].map(([label, value]) => (
          <div key={label as string} className="rounded-lg border border-line bg-white p-5 shadow-soft">
            <div className="text-3xl font-semibold">{value as number}</div>
            <div className="mt-1 text-sm text-ink/60">{label as string}</div>
          </div>
        ))}
      </div>
      <div className="overflow-hidden rounded-lg border border-line bg-white shadow-soft">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-paper text-xs uppercase text-ink/55">
            <tr><th className="px-4 py-3">Source</th><th className="px-4 py-3">Entity types</th><th className="px-4 py-3">Schedule</th><th className="px-4 py-3">Rules</th></tr>
          </thead>
          <tbody className="divide-y divide-line">
            {crawlSources.map((source) => (
              <tr key={source.id}>
                <td className="px-4 py-4"><div className="font-semibold">{source.id}</div><div className="text-xs text-ink/55">{source.name}</div></td>
                <td className="px-4 py-4">{source.entityTypes.join(", ")}</td>
                <td className="px-4 py-4 font-mono text-xs">{source.schedule}</td>
                <td className="px-4 py-4 text-xs text-ink/65">review: {String(source.rules.requiresReview)} / max: {source.rules.maxRecords ?? "-"} / confidence: {source.confidence}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section className="rounded-lg border border-line bg-white p-5 shadow-soft">
          <h2 className="mb-4 text-lg font-semibold">Recent crawl runs</h2>
          <div className="grid gap-2">
            {runRows.length ? runRows.map((run) => (
              <div key={run.id} className="rounded-md bg-paper px-3 py-2 text-sm">
                <div className="flex justify-between gap-3"><span className="font-semibold">{run.source.id}</span><span>{run.status} / {run.recordsFound} records</span></div>
                <div className="mt-1 text-xs text-ink/55">{run.startedAt.toLocaleString()} {run.message ? `/ ${run.message}` : ""}</div>
              </div>
            )) : <div className="rounded-md bg-paper px-3 py-2 text-sm text-ink/60">No crawl runs yet. Run `npm run crawl` after DATABASE_URL is configured.</div>}
          </div>
        </section>
        <section className="rounded-lg border border-line bg-white p-5 shadow-soft">
          <h2 className="mb-4 text-lg font-semibold">Review candidates</h2>
          <div className="grid gap-2">
            {candidateRows.length ? candidateRows.map((candidate) => (
              <div key={candidate.id} className="rounded-md bg-paper px-3 py-2 text-sm">
                <div className="flex justify-between gap-3"><span className="font-semibold">{candidate.title}</span><span>{candidate.status}</span></div>
                <div className="mt-1 text-xs text-ink/55">{candidate.source.id} / {candidate.entityType} / confidence {String(candidate.confidence)}</div>
              </div>
            )) : <div className="rounded-md bg-paper px-3 py-2 text-sm text-ink/60">No pending candidates yet.</div>}
          </div>
        </section>
      </div>
    </PageShell>
  );
}
