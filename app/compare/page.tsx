import { GitCompare } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { models, type ModelRecord } from "@/lib/data";
import { getDictionary } from "@/lib/i18n";
import { getRequestLocale } from "@/lib/i18n-server";

const selected = models.slice(0, 4);

export default async function ComparePage() {
  const locale = await getRequestLocale();
  const t = getDictionary(locale);
  const rows: Array<[string, keyof ModelRecord]> = [
    ["Composite score", "score"],
    ["Reasoning", "reasoning"],
    ["Coding", "coding"],
    ["Math", "math"],
    ["Writing", "writing"],
    ["Context tokens", "context"],
    ["Input price", "inputPrice"],
    ["Output price", "outputPrice"],
    ["Speed", "speed"]
  ];

  return (
    <PageShell title={t.pages.compareTitle} eyebrow={t.nav.compare} description={t.pages.compareDescription}>
      <div className="mb-6 rounded-lg border border-line bg-white p-5 shadow-soft">
        <div className="mb-4 flex items-center gap-2 font-semibold">
          <GitCompare size={18} className="text-brand" /> Comparison set
        </div>
        <div className="grid gap-3 md:grid-cols-4">
          {selected.map((model) => (
            <select key={model.id} className="rounded-md border border-line bg-paper px-3 py-2 text-sm" defaultValue={model.id}>
              {models.map((option) => (
                <option key={option.id} value={option.id}>{option.name}</option>
              ))}
            </select>
          ))}
        </div>
      </div>
      <div className="overflow-hidden rounded-lg border border-line bg-white shadow-soft">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] text-left text-sm">
            <thead className="bg-paper">
              <tr>
                <th className="px-4 py-3">Metric</th>
                {selected.map((model) => (
                  <th key={model.id} className="px-4 py-3">{model.name}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {rows.map(([label, key]) => (
                <tr key={key}>
                  <td className="px-4 py-4 font-semibold">{label}</td>
                  {selected.map((model) => (
                    <td key={model.id} className="px-4 py-4">{formatValue(model[key])}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </PageShell>
  );
}

function formatValue(value: ModelRecord[keyof ModelRecord]) {
  if (typeof value === "number") return value.toLocaleString();
  if (Array.isArray(value)) return value.join(", ");
  return String(value);
}
