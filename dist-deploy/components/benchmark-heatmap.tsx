import type { BenchmarkRecord, ModelRecord } from "@/lib/data";

const metricByCategory: Record<string, keyof ModelRecord> = {
  Reasoning: "reasoning",
  Knowledge: "score",
  Math: "math",
  Coding: "coding",
  Vision: "vision"
};

export function BenchmarkHeatmap({ models, benchmarks }: { models: ModelRecord[]; benchmarks: BenchmarkRecord[] }) {
  const topModels = [...models].sort((a, b) => b.score - a.score).slice(0, 5);

  return (
    <section className="rounded-lg border border-line bg-white p-5 shadow-soft">
      <div className="mb-4">
        <h2 className="text-xl font-semibold">Benchmark heatmap</h2>
        <p className="mt-1 text-sm text-ink/60">Category-normalized benchmark proxy scores by model.</p>
      </div>
      <div className="overflow-x-auto">
        <div className="grid min-w-[760px]" style={{ gridTemplateColumns: `180px repeat(${benchmarks.length}, minmax(76px, 1fr))` }}>
          <div className="border-b border-line p-2 text-xs font-semibold uppercase text-ink/50">Model</div>
          {benchmarks.map((benchmark) => (
            <div key={benchmark.id} className="border-b border-line p-2 text-xs font-semibold uppercase text-ink/50">
              {benchmark.name}
            </div>
          ))}
          {topModels.map((model) => (
            <Row key={model.id} model={model} benchmarks={benchmarks} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Row({ model, benchmarks }: { model: ModelRecord; benchmarks: BenchmarkRecord[] }) {
  return (
    <>
      <div className="border-b border-line p-2 text-sm font-semibold">{model.name}</div>
      {benchmarks.map((benchmark) => {
        const metric = metricByCategory[benchmark.category] ?? "score";
        const value = Number(model[metric]);
        return (
          <div key={benchmark.id} className="border-b border-line p-1">
            <div
              className="flex h-9 items-center justify-center rounded text-xs font-semibold text-white"
              style={{ background: heatColor(value) }}
            >
              {value.toFixed(0)}
            </div>
          </div>
        );
      })}
    </>
  );
}

function heatColor(value: number) {
  if (value <= 0) return "#94a3b8";
  if (value >= 92) return "#126c63";
  if (value >= 88) return "#2f6f9f";
  if (value >= 84) return "#6f4a8e";
  return "#d95d39";
}
