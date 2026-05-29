"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
  ZAxis
} from "recharts";
import type { ModelRecord } from "@/lib/data";

const palette = ["#126c63", "#d95d39", "#6f4a8e", "#2f6f9f", "#9b6b2f", "#475569", "#0f766e"];

type Labels = {
  title: string;
  subtitle: string;
  capability: string;
  priceSpeed: string;
  context: string;
  provider: string;
  value: string;
};

const defaultLabels: Labels = {
  title: "Model analytics",
  subtitle: "Visual signals across quality, cost, latency, context, and provider coverage.",
  capability: "Capability profile",
  priceSpeed: "Price vs speed",
  context: "Context window",
  provider: "Provider mix",
  value: "Value index"
};

export function ModelAnalytics({ models, labels = defaultLabels }: { models: ModelRecord[]; labels?: Partial<Labels> }) {
  const t = { ...defaultLabels, ...labels };
  const top = [...models].sort((a, b) => b.score - a.score).slice(0, 5);
  const capability = ["reasoning", "coding", "math", "writing", "vision", "arena"].map((key) => ({
    metric: key,
    average: average(models.map((model) => Number(model[key as keyof ModelRecord]))),
    leader: Math.max(...models.map((model) => Number(model[key as keyof ModelRecord])))
  }));
  const scatter = models.map((model) => ({
    name: model.name,
    price: model.inputPrice + model.outputPrice,
    speed: model.speed,
    score: model.score,
    provider: model.provider
  }));
  const context = [...models]
    .sort((a, b) => b.context - a.context)
    .map((model) => ({
      name: shortName(model.name),
      context: model.context / 1000
    }));
  const providers = Object.entries(
    models.reduce<Record<string, number>>((acc, model) => {
      acc[model.provider] = (acc[model.provider] ?? 0) + 1;
      return acc;
    }, {})
  ).map(([name, value]) => ({ name, value }));
  const valueIndex = top.map((model) => ({
    name: shortName(model.name),
    value: Math.round((model.score * model.speed) / Math.max(1, model.inputPrice + model.outputPrice))
  }));

  return (
    <section className="grid gap-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-2xl font-semibold">{t.title}</h2>
          <p className="mt-1 text-sm leading-6 text-ink/60">{t.subtitle}</p>
        </div>
      </div>
      <div className="grid gap-4 xl:grid-cols-2">
        <ChartCard title={t.capability}>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={capability}>
              <PolarGrid />
              <PolarAngleAxis dataKey="metric" tick={{ fontSize: 12 }} />
              <Radar name="Average" dataKey="average" stroke="#126c63" fill="#126c63" fillOpacity={0.28} />
              <Radar name="Leader" dataKey="leader" stroke="#d95d39" fill="#d95d39" fillOpacity={0.16} />
              <Legend />
              <Tooltip />
            </RadarChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard title={t.priceSpeed}>
          <ResponsiveContainer width="100%" height={300}>
            <ScatterChart margin={{ top: 12, right: 18, bottom: 12, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" dataKey="price" name="Price" unit="$" tick={{ fontSize: 12 }} />
              <YAxis type="number" dataKey="speed" name="Speed" unit=" tok/s" tick={{ fontSize: 12 }} />
              <ZAxis type="number" dataKey="score" range={[80, 420]} />
              <Tooltip cursor={{ strokeDasharray: "3 3" }} />
              <Scatter name="Models" data={scatter} fill="#126c63" />
            </ScatterChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard title={t.context}>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={context} margin={{ top: 10, right: 18, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="contextFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6f4a8e" stopOpacity={0.45} />
                  <stop offset="95%" stopColor="#6f4a8e" stopOpacity={0.05} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip formatter={(value) => [`${Number(value).toLocaleString()}K`, "Context"]} />
              <Area type="monotone" dataKey="context" stroke="#6f4a8e" fill="url(#contextFill)" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>
        <div className="grid gap-4 md:grid-cols-2">
          <ChartCard title={t.provider}>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={providers} dataKey="value" nameKey="name" innerRadius={58} outerRadius={98} paddingAngle={3}>
                  {providers.map((entry, index) => (
                    <Cell key={entry.name} fill={palette[index % palette.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>
          <ChartCard title={t.value}>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={valueIndex} layout="vertical" margin={{ top: 8, right: 12, left: 12, bottom: 8 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" tick={{ fontSize: 12 }} />
                <YAxis type="category" dataKey="name" width={92} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="value" fill="#d95d39" radius={[0, 5, 5, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      </div>
    </section>
  );
}

function ChartCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-line bg-white p-5 shadow-soft">
      <div className="mb-4 text-sm font-semibold text-ink/75">{title}</div>
      {children}
    </div>
  );
}

function average(values: number[]) {
  return Math.round(values.reduce((sum, value) => sum + value, 0) / values.length);
}

function shortName(name: string) {
  return name.replace("Claude 3.5 ", "Claude ").replace("Gemini 1.5 ", "Gemini ").replace("DeepSeek-", "DS-");
}
