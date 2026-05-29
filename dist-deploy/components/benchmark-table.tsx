import type { BenchmarkRecord } from "@/lib/data";
import { getDictionary } from "@/lib/i18n";
import { getRequestLocale } from "@/lib/i18n-server";

export async function BenchmarkTable({ benchmarks }: { benchmarks: BenchmarkRecord[] }) {
  const locale = await getRequestLocale();
  const t = getDictionary(locale).table;

  return (
    <div className="overflow-hidden rounded-lg border border-line bg-white shadow-soft">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-paper text-xs uppercase text-ink/55">
            <tr>
              <th className="px-4 py-3">{t.benchmark}</th>
              <th className="px-4 py-3">{t.category}</th>
              <th className="px-4 py-3">{t.leader}</th>
              <th className="px-4 py-3">{t.bestScore}</th>
              <th className="px-4 py-3">{t.updated}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {benchmarks.map((benchmark) => (
              <tr key={benchmark.id} className="hover:bg-paper/70">
                <td className="px-4 py-4">
                  <div className="font-semibold">{benchmark.name}</div>
                  <div className="mt-1 text-xs text-ink/60">{benchmark.description}</div>
                </td>
                <td className="px-4 py-4">{benchmark.category}</td>
                <td className="px-4 py-4">{benchmark.bestModel}</td>
                <td className="px-4 py-4 font-semibold text-brand">
                  {benchmark.bestScore}
                  {benchmark.unit}
                </td>
                <td className="px-4 py-4">{benchmark.updatedAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
