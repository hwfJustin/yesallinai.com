import { ModelTable } from "@/components/model-table";
import { PageShell } from "@/components/page-shell";
import { rankBy } from "@/lib/data";

export default function AdminModelsPage() {
  return (
    <PageShell title="Model Management" eyebrow="Admin" description="Create, edit, merge, and publish normalized model records.">
      <div className="mb-5 flex flex-wrap gap-3">
        <button className="rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white">New model</button>
        <button className="rounded-md border border-line bg-white px-4 py-2 text-sm font-semibold">Import CSV</button>
        <button className="rounded-md border border-line bg-white px-4 py-2 text-sm font-semibold">Export JSON</button>
      </div>
      <ModelTable models={rankBy("score")} />
    </PageShell>
  );
}
