import { notFound } from "next/navigation";
import { PageShell } from "@/components/page-shell";
import { getModel, models } from "@/lib/data";
import { ModelAnalytics } from "@/components/model-analytics";

export default async function ModelDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const model = getModel(id);
  if (!model) notFound();

  const metrics = [
    ["Composite", model.score],
    ["Reasoning", model.reasoning],
    ["Coding", model.coding],
    ["Math", model.math],
    ["Writing", model.writing],
    ["Arena", model.arena]
  ];

  return (
    <PageShell title={model.name} eyebrow={model.provider} description={model.summary}>
      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="rounded-lg border border-line bg-white p-6 shadow-soft">
          <div className="grid gap-4 text-sm">
            <div className="flex justify-between gap-4"><span className="text-ink/60">Provider</span><span className="font-semibold">{model.provider}</span></div>
            <div className="flex justify-between gap-4"><span className="text-ink/60">License</span><span className="font-semibold">{model.license}</span></div>
            <div className="flex justify-between gap-4"><span className="text-ink/60">Release date</span><span className="font-semibold">{model.releaseDate}</span></div>
            <div className="flex justify-between gap-4"><span className="text-ink/60">Context</span><span className="font-semibold">{model.context.toLocaleString()} tokens</span></div>
            <div className="flex justify-between gap-4"><span className="text-ink/60">Input / output</span><span className="font-semibold">${model.inputPrice} / ${model.outputPrice}</span></div>
            <div className="flex justify-between gap-4"><span className="text-ink/60">Speed</span><span className="font-semibold">{model.speed} tok/s</span></div>
          </div>
        </div>
        <div className="rounded-lg border border-line bg-white p-6 shadow-soft">
          <h2 className="mb-5 text-xl font-semibold">Scores</h2>
          <div className="grid gap-4">
            {metrics.map(([label, value]) => (
              <div key={label as string}>
                <div className="mb-1 flex justify-between text-sm"><span>{label as string}</span><span className="font-semibold">{Number(value).toFixed(1)}</span></div>
                <div className="h-2 rounded-full bg-paper">
                  <div className="h-2 rounded-full bg-brand" style={{ width: `${Number(value)}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-8">
        <ModelAnalytics
          models={[model, ...models.filter((item) => item.id !== model.id)].slice(0, 5)}
          labels={{
            title: `${model.name} comparison dashboard`,
            subtitle: "Compare this model against the nearest tracked alternatives."
          }}
        />
      </div>
    </PageShell>
  );
}
